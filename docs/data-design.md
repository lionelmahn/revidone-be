# Thiết kế dữ liệu và luồng Pull Request

Tài liệu này mô tả dữ liệu cho 35 chức năng cốt lõi của ReviDone và đường đi của một Pull Request (PR), từ lúc GitHub báo tin đến lúc có kết quả review.

- [1. Tổng quan](#1-tổng-quan)
- [2. ERD chi tiết](#2-erd-chi-tiết)
- [3. Quyết định thiết kế](#3-quyết-định-thiết-kế)
- [4. Luồng từ webhook GitHub đến kết quả](#4-luồng-từ-webhook-github-đến-kết-quả)
- [5. Vòng đời của công việc](#5-vòng-đời-của-công-việc)
- [6. Chức năng nào dùng bảng nào](#6-chức-năng-nào-dùng-bảng-nào)
- [7. Phần để sau](#7-phần-để-sau)

## 1. Tổng quan

Hệ thống có 20 bảng. Quan hệ cốt lõi:

- Một **dự án** có nhiều thành viên, nhiều công việc và nối được với nhiều repository (VD: một repo FE, một repo BE).
- Một **công việc** có nhiều tiêu chí nghiệm thu và nhiều PR.
- Một **PR** có nhiều lượt AI review và nhiều lượt duyệt của con người.
- Một **lượt AI review** có nhiều nhận xét và kết quả đối chiếu từng tiêu chí. Mỗi nhận xét có lịch sử xử lý.

Để dễ nhìn, sơ đồ dưới đây lược bỏ ba bảng, phần chi tiết ở mục 2 có đủ:

- `users` và `sessions`: gần như bảng nào cũng trỏ tới người thực hiện nên sẽ rất nhiều đường nối.
- `webhook_events`: không nối với bảng nào, vì sự kiện được lưu trước khi biết nó thuộc repository nào.

```mermaid
erDiagram
    projects ||--o{ project_members : "project_id"
    projects ||--o{ code_conventions : "project_id"
    projects ||--o{ tasks : "project_id"
    tasks ||--o{ acceptance_criteria : "task_id"
    tasks ||--o{ task_acceptances : "task_id"
    task_acceptances ||--o{ task_acceptance_items : "acceptance_id"
    acceptance_criteria ||--o{ task_acceptance_items : "criterion_id"
    tasks ||--o{ task_comments : "task_id"
    tasks ||--o{ task_activities : "task_id"
    projects ||--o{ repositories : "project_id"
    github_installations ||--o{ repositories : "installation_id"
    repositories ||--o{ pull_requests : "repository_id"
    tasks |o--o{ pull_requests : "task_id"
    pull_requests ||--o{ pull_request_reviews : "pull_request_id"
    pull_requests ||--o{ ai_reviews : "pull_request_id"
    tasks |o--o{ ai_reviews : "task_id"
    code_conventions |o--o{ ai_reviews : "code_convention_id"
    ai_reviews ||--o{ ai_findings : "ai_review_id"
    ai_findings ||--o{ finding_actions : "finding_id"
    ai_reviews ||--o{ ai_criterion_checks : "ai_review_id"
    acceptance_criteria ||--o{ ai_criterion_checks : "criterion_id"
```

## 2. ERD chi tiết

Ký hiệu: `PK` khóa chính, `FK` khóa ngoại, `UK` không được trùng. Đầu nối có vòng tròn ở phía bảng cha nghĩa là cột đó được để trống.

### 2.1. Người dùng và dự án

```mermaid
erDiagram
    users ||--o{ sessions : "user_id"
    users ||--o{ projects : "created_by_id"
    projects ||--o{ project_members : "project_id"
    users ||--o{ project_members : "user_id"
    projects ||--o{ code_conventions : "project_id"
    users ||--o{ code_conventions : "created_by_id"
    users {
        uuid id PK
        text email UK
        text password_hash
        text full_name
        text job_title
        text avatar_url
        text github_username UK "Để biết ai là tác giả PR"
        enum system_role
        enum status "Admin khóa thì LOCKED, không xóa tài khoản"
        int failed_login_count
        timestamptz locked_until "Tạm khóa khi đăng nhập sai nhiều lần"
        timestamptz created_at
        timestamptz updated_at
    }
    sessions {
        uuid id PK
        uuid user_id FK
        text token_hash UK "Chỉ lưu bản băm, không lưu mã phiên gốc"
        timestamptz expires_at
        timestamptz created_at
    }
    projects {
        uuid id PK
        text code UK "Mã ngắn, VD: DEV"
        text name
        text description
        date start_date
        date end_date
        int last_task_number "Số công việc cuối đã cấp, để mã không trùng"
        uuid created_by_id FK
        timestamptz created_at
        timestamptz updated_at
    }
    project_members {
        uuid project_id PK,FK
        uuid user_id PK,FK
        enum role
        timestamptz joined_at
    }
    code_conventions {
        uuid id PK
        uuid project_id FK
        int version "Mỗi lần sửa là một bản mới, số lớn nhất là bản đang dùng"
        text content
        uuid created_by_id FK
        timestamptz created_at
    }
```

Ràng buộc thêm: mỗi người có một dòng trong mỗi dự án; `(project_id, version)` của `code_conventions` không trùng.

### 2.2. Công việc và nghiệm thu

```mermaid
erDiagram
    tasks ||--o{ acceptance_criteria : "task_id"
    tasks ||--o{ task_acceptances : "task_id"
    task_acceptances ||--o{ task_acceptance_items : "acceptance_id"
    acceptance_criteria ||--o{ task_acceptance_items : "criterion_id"
    tasks ||--o{ task_comments : "task_id"
    tasks ||--o{ task_activities : "task_id"
    tasks {
        uuid id PK
        uuid project_id FK
        int number "Ghép với mã dự án thành DEV-102"
        text title
        text description
        enum status
        enum priority
        uuid assignee_id FK
        uuid reviewer_id FK
        date due_date
        uuid created_by_id FK
        timestamptz cancelled_at "Có giá trị nghĩa là đã hủy"
        timestamptz created_at
        timestamptz updated_at
    }
    acceptance_criteria {
        uuid id PK
        uuid task_id FK
        text content
        int position
        timestamptz removed_at "Xóa mềm, vì kết quả AI cũ còn trỏ tới"
        timestamptz created_at
    }
    task_acceptances {
        uuid id PK
        uuid task_id FK
        uuid decided_by_id FK
        enum decision
        text reason "Bắt buộc khi trả lại"
        timestamptz created_at
    }
    task_acceptance_items {
        uuid acceptance_id PK,FK
        uuid criterion_id PK,FK
        boolean passed
        text note
    }
    task_comments {
        uuid id PK
        uuid task_id FK
        uuid author_id FK
        text content
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }
    task_activities {
        uuid id PK
        uuid task_id FK
        uuid actor_id FK "Trống nghĩa là hệ thống tự làm, VD: do PR merge"
        text type "VD: status_changed, assignee_changed"
        jsonb data "Giá trị cũ và mới"
        timestamptz created_at
    }
```

Ràng buộc thêm: `(project_id, number)` của `tasks` không trùng, nên mã như `DEV-102` là duy nhất.

### 2.3. GitHub và duyệt code

```mermaid
erDiagram
    github_installations ||--o{ repositories : "installation_id"
    repositories ||--o{ pull_requests : "repository_id"
    pull_requests ||--o{ pull_request_reviews : "pull_request_id"
    github_installations {
        uuid id PK
        bigint installation_id UK "Mã GitHub cấp khi cài GitHub App"
        text account_login
        timestamptz removed_at "Có giá trị khi người dùng gỡ App"
        timestamptz created_at
    }
    repositories {
        uuid id PK
        uuid project_id FK
        uuid installation_id FK
        bigint github_repo_id UK "Không đổi khi repo đổi tên"
        text full_name "VD: lionelmahn/revidone-be"
        text default_branch
        uuid connected_by_id FK
        timestamptz connected_at
    }
    webhook_events {
        uuid id PK
        text delivery_id UK "Từ header X-GitHub-Delivery, chống xử lý trùng"
        text event "VD: pull_request"
        text action "VD: opened, synchronize, closed"
        jsonb payload
        enum status
        int attempts
        text error
        timestamptz received_at
        timestamptz processed_at
    }
    pull_requests {
        uuid id PK
        uuid repository_id FK
        int number
        text title
        text body
        text url
        uuid task_id FK "Trống nếu không gắn được, hệ thống sẽ cảnh báo"
        enum task_link_source "MANUAL thì hệ thống không tự đổi nữa"
        text author_login
        uuid author_id FK "Trống nếu tác giả chưa khai báo tài khoản GitHub"
        text source_branch
        text target_branch
        text head_sha "Commit mới nhất của PR"
        enum state
        boolean is_draft
        int additions
        int deletions
        int changed_files
        timestamptz opened_at
        timestamptz merged_at
        timestamptz closed_at
        timestamptz github_updated_at "Bỏ qua sự kiện cũ đến muộn"
    }
    pull_request_reviews {
        uuid id PK
        uuid pull_request_id FK
        uuid reviewer_id FK
        enum decision
        text comment "Bắt buộc khi yêu cầu sửa"
        text head_sha "Khác commit mới nhất thì kết quả duyệt hết hiệu lực"
        timestamptz created_at
    }
```

Ràng buộc thêm: `(repository_id, number)` của `pull_requests` không trùng, nên webhook lặp không tạo PR trùng.

### 2.4. AI review

```mermaid
erDiagram
    ai_reviews ||--o{ ai_findings : "ai_review_id"
    ai_findings ||--o{ finding_actions : "finding_id"
    ai_reviews ||--o{ ai_criterion_checks : "ai_review_id"
    ai_reviews {
        uuid id PK
        uuid pull_request_id FK
        text head_sha "Commit được review"
        enum trigger
        uuid requested_by_id FK
        enum status
        uuid task_id FK "Công việc lúc review, để lấy yêu cầu và tiêu chí"
        uuid code_convention_id FK "Bản quy ước code đã dùng"
        text model
        text prompt_version
        text summary
        jsonb skipped_files "File không được review và lý do"
        int attempts
        text error
        int input_tokens
        int output_tokens
        decimal cost_usd
        timestamptz created_at
        timestamptz started_at
        timestamptz finished_at
    }
    ai_findings {
        uuid id PK
        uuid ai_review_id FK
        text file_path
        int start_line
        int end_line
        enum severity
        enum category
        text title
        text explanation
        text suggestion
        enum status
        text fingerprint "Dấu nhận dạng, để nhận ra lỗi cũ ở lượt review sau"
        timestamptz created_at
    }
    finding_actions {
        uuid id PK
        uuid finding_id FK
        uuid actor_id FK "Trống nghĩa là hệ thống tự làm"
        enum action
        text reason "Bắt buộc khi bác bỏ hoặc mở lại"
        timestamptz created_at
    }
    ai_criterion_checks {
        uuid ai_review_id PK,FK
        uuid criterion_id PK,FK
        text criterion_content "Nội dung tiêu chí lúc review, phòng khi bị sửa sau đó"
        enum result
        text explanation
    }
```

### 2.5. Các giá trị cố định

| Tên | Giá trị |
|---|---|
| `SystemRole` | `ADMIN`, `MEMBER` |
| `UserStatus` | `ACTIVE`, `LOCKED` |
| `ProjectRole` | `PM`, `REVIEWER`, `DEVELOPER` |
| `TaskStatus` | `TODO`, `IN_PROGRESS`, `IN_REVIEW`, `WAITING_ACCEPTANCE`, `DONE` |
| `TaskPriority` | `LOW`, `MEDIUM`, `HIGH`, `URGENT` |
| `AcceptanceDecision` | `ACCEPTED`, `RETURNED` |
| `WebhookEventStatus` | `PENDING`, `PROCESSED`, `IGNORED`, `FAILED` |
| `PullRequestState` | `OPEN`, `MERGED`, `CLOSED` |
| `TaskLinkSource` | `AUTO`, `MANUAL` |
| `ReviewDecision` | `APPROVED`, `CHANGES_REQUESTED` |
| `AiReviewTrigger` | `AUTO`, `MANUAL` |
| `AiReviewStatus` | `QUEUED`, `RUNNING`, `COMPLETED`, `FAILED`, `CANCELLED` |
| `FindingSeverity` | `HIGH`, `MEDIUM`, `LOW` |
| `FindingCategory` | `REQUIREMENT`, `SECURITY`, `LOGIC`, `ERROR_HANDLING`, `CONVENTION` |
| `FindingStatus` | `OPEN`, `ACCEPTED`, `FIXED`, `DISMISSED` |
| `FindingActionType` | `ACCEPT`, `MARK_FIXED`, `DISMISS`, `CONFIRM_DISMISSAL`, `REOPEN` |
| `CriterionResult` | `MET`, `NOT_MET`, `INSUFFICIENT` |

## 3. Quyết định thiết kế

| # | Quyết định | Lý do |
|---|---|---|
| 1 | Mỗi người có **một vai trò trong mỗi dự án**, nhưng khác dự án thì vai trò có thể khác | Đơn giản khi kiểm tra quyền |
| 2 | Một repository chỉ thuộc **một dự án**; một dự án có nhiều repository | Nhận webhook là biết ngay thuộc dự án nào |
| 3 | Một PR gắn với **tối đa một công việc**; một công việc có nhiều PR | Đủ cho trường hợp FE và BE tách repo, tránh tranh chấp khi đổi trạng thái |
| 4 | Phiên đăng nhập lưu trong database | Đăng xuất hoặc khóa tài khoản có hiệu lực ngay |
| 5 | **Không lưu nội dung code**, chỉ lưu thông tin PR và lấy code từ GitHub khi cần | Database nhẹ, giảm rủi ro lộ code |
| 6 | Mỗi lần sửa quy ước code là một phiên bản mới; mỗi lượt AI review ghi lại phiên bản đã dùng | Lượt sau dùng bản mới, lượt cũ vẫn giải thích được |
| 7 | Kết quả duyệt gắn với commit (`head_sha`) | Có commit mới thì kết quả duyệt cũ tự hết hiệu lực |
| 8 | Nhận xét có `fingerprint` để nhận ra lỗi cũ | Lỗi đã bác bỏ không bắt Developer xử lý lại ở lượt sau |
| 9 | Khóa, hủy hoặc đánh dấu xóa thay vì xóa hẳn | Giữ lịch sử công việc |
| 10 | Thứ tính ra được thì không lưu, VD: quá hạn, PR merge khi chưa duyệt | Tránh số liệu lệch nhau |
| 11 | Mọi cột thời gian lưu kèm múi giờ (`timestamptz`), hiển thị và tính quá hạn theo giờ Việt Nam | Máy chủ thường chạy giờ UTC, lệch 7 tiếng; thiếu múi giờ thì hiện sai giờ và báo quá hạn sai ngày |

**Khi nào AI chặn việc duyệt?** Xét lượt review **đã hoàn thành gần nhất** của PR, kể cả khi lượt đó ở commit cũ hơn. Nếu chỉ xét commit hiện tại thì đẩy thêm một commit đúng lúc AI lỗi sẽ làm lọt lỗi mức Cao chưa xử lý.

| Tình trạng | Reviewer duyệt được không |
|---|---|
| Còn nhận xét mức Cao ở trạng thái `OPEN` hoặc `ACCEPTED` | Không, phải sửa hoặc bác bỏ kèm lý do trước |
| AI đang chạy | Chờ. Mỗi lượt có giới hạn thời gian nên không chờ mãi |
| AI lỗi ở commit mới nhất | Duyệt tay được, miễn là không còn lỗi mức Cao từ lượt hoàn thành gần nhất. Màn hình ghi rõ AI chưa review bản này |

## 4. Luồng từ webhook GitHub đến kết quả

### 4.1. Khi mọi thứ bình thường

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer
    participant GH as GitHub
    participant API as API
    participant DB as PostgreSQL
    participant Q as Hàng đợi
    participant W as Worker
    participant AI as Dịch vụ AI
    actor Rev as Reviewer

    Dev->>GH: Mở PR từ nhánh feature/DEV-102-login
    GH->>API: Webhook pull_request
    API->>API: Kiểm tra chữ ký
    API->>DB: Lưu webhook_events
    API->>Q: Thêm việc đồng bộ PR
    API-->>GH: Đã nhận

    rect rgba(100, 150, 200, 0.12)
        Note over DB,W: Đồng bộ PR
        Q->>W: Giao việc
        W->>DB: Lưu pull_requests, gắn với DEV-102
        W->>DB: Công việc sang Đang review
        W->>DB: Tạo ai_reviews
        W->>Q: Thêm việc AI review
    end

    rect rgba(120, 180, 120, 0.12)
        Note over GH,AI: AI review
        Q->>W: Giao việc
        W->>GH: Lấy phần code thay đổi
        W->>DB: Lấy yêu cầu, tiêu chí, quy ước code
        W->>W: Bỏ file thừa, che khóa bí mật
        W->>AI: Gửi code và ngữ cảnh
        AI-->>W: Nhận xét và đối chiếu tiêu chí
        W->>W: Kiểm tra file và dòng có thật
        W->>DB: Lưu ai_findings, ai_criterion_checks
    end

    Dev->>API: Xử lý từng nhận xét
    Rev->>API: Duyệt hoặc yêu cầu sửa
```

**Vì sao cần hàng đợi?** GitHub chỉ chờ trả lời trong 10 giây, còn AI có thể chạy lâu hơn. API chỉ lưu lại và trả lời ngay, phần nặng để Worker làm sau.

**Có commit mới** thì GitHub gửi webhook `synchronize` và luồng chạy lại từ bước 2 với commit mới.

### 4.2. Khi có lỗi

| Tình huống | Hệ thống làm gì |
|---|---|
| Chữ ký webhook sai | Từ chối, không lưu |
| Webhook lặp | Trùng `delivery_id` nên bỏ qua |
| Webhook đến sai thứ tự | So `github_updated_at`, bỏ qua sự kiện cũ |
| Lưu được sự kiện nhưng không đưa được vào hàng đợi | Sự kiện vẫn ở `PENDING`, một việc chạy định kỳ sẽ đưa vào lại |
| Máy chủ tắt đúng lúc GitHub gửi | GitHub không tự gửi lại, nên hệ thống định kỳ đối chiếu các PR đang mở |
| Repository chưa nối với dự án nào | Đánh dấu `IGNORED` |
| PR không có mã công việc | Vẫn lưu và AI vẫn review code, nhưng không đối chiếu tiêu chí; hiện cảnh báo để gắn bằng tay |
| PR gắn với công việc đã hoàn thành hoặc đã hủy | Vẫn lưu, không đổi trạng thái công việc, hiện cảnh báo |
| PR nháp | Lưu nhưng chưa review, chờ tới khi chuyển thành PR thật |
| Có commit mới khi AI đang chạy | Lượt cũ chuyển `CANCELLED`, tạo lượt mới |
| Gọi AI hoặc GitHub bị lỗi | Thử lại có giới hạn, vẫn lỗi thì ghi `FAILED` kèm lý do; chạy lại bằng tay được |
| AI trả về file hoặc dòng không có trong PR | Bỏ nhận xét đó |
| PR quá lớn | Chia theo file, phần không review được ghi vào `skipped_files` |

## 5. Vòng đời của công việc

```mermaid
stateDiagram-v2
    state "Cần làm" as TODO
    state "Đang làm" as IN_PROGRESS
    state "Đang review" as IN_REVIEW
    state "Chờ nghiệm thu" as WAITING
    state "Hoàn thành" as DONE

    [*] --> TODO
    TODO --> IN_PROGRESS: Developer bắt đầu
    TODO --> IN_REVIEW: Mở PR
    IN_PROGRESS --> IN_REVIEW: Mở PR
    IN_REVIEW --> IN_PROGRESS: PR đóng, không merge
    IN_REVIEW --> WAITING: PR đã merge
    IN_PROGRESS --> WAITING: Báo xong, việc không có code
    WAITING --> IN_PROGRESS: PM trả lại kèm lý do
    WAITING --> IN_REVIEW: Mở thêm PR
    WAITING --> DONE: PM chấp nhận
    DONE --> [*]
```

Công việc có nhiều PR thì chỉ sang **Chờ nghiệm thu** khi không còn PR nào đang mở và có ít nhất một PR đã merge. Nếu công việc từng bị trả lại, chỉ tính PR merge **sau lần trả lại gần nhất**, để một PR sửa bị đóng không làm công việc quay lại Chờ nghiệm thu khi chưa sửa gì. Duyệt hay yêu cầu sửa không làm đổi trạng thái công việc, kết quả này hiện ngay trên PR.

## 6. Chức năng nào dùng bảng nào

| Mã | Chức năng | Bảng chính |
|---|---|---|
| R1.1.1 | Đăng nhập | `users`, `sessions` |
| R1.1.2 | Đăng xuất | `sessions` |
| R1.1.3 | Đổi mật khẩu | `users`, `sessions` |
| R1.2.1 | Quản lý tài khoản người dùng | `users`, `sessions` |
| R1.2.2 | Phân quyền hệ thống | `users` |
| R1.2.3 | Cập nhật hồ sơ cá nhân | `users` |
| R2.1.1 | Tạo dự án | `projects`, `project_members` |
| R2.1.2 | Xem danh sách dự án | `projects`, `project_members` |
| R2.1.3 | Cập nhật thông tin dự án | `projects` |
| R2.2.1 | Quản lý thành viên dự án | `project_members` |
| R2.2.2 | Khai báo quy ước code | `code_conventions` |
| R3.1.1 | Quản lý công việc | `tasks`, `projects`, `task_activities` |
| R3.1.2 | Phân công công việc | `tasks`, `project_members`, `task_activities` |
| R3.1.3 | Quản lý tiêu chí nghiệm thu | `acceptance_criteria` |
| R3.1.4 | Xem chi tiết công việc | `tasks`, `acceptance_criteria`, `task_activities`, `pull_requests` |
| R3.2.1 | Xem bảng công việc | `tasks` |
| R3.2.2 | Xem việc của tôi | `tasks`, `projects` |
| R3.2.3 | Cập nhật trạng thái công việc | `tasks`, `task_activities` |
| R3.2.4 | Nghiệm thu công việc | `task_acceptances`, `task_acceptance_items`, `tasks` |
| R3.3.1 | Bình luận công việc | `task_comments` |
| R4.1.1 | Kết nối repository | `github_installations`, `repositories` |
| R4.2.1 | Đồng bộ Pull Request | `webhook_events`, `pull_requests` |
| R4.2.2 | Gắn Pull Request với công việc | `pull_requests`, `tasks` |
| R4.2.3 | Xem danh sách Pull Request | `pull_requests` |
| R4.2.4 | Xem chi tiết Pull Request | `pull_requests`, `repositories` |
| R4.2.5 | Cập nhật trạng thái công việc theo PR | `pull_requests`, `tasks`, `task_activities` |
| R5.1.1 | Xem hàng chờ duyệt | `pull_requests`, `tasks`, `pull_request_reviews` |
| R5.1.2 | Duyệt Pull Request | `pull_request_reviews`, `ai_findings` |
| R6.1.1 | Review Pull Request tự động | `ai_reviews`, `ai_findings`, `ai_criterion_checks`, `code_conventions` |
| R6.1.2 | Yêu cầu review lại | `ai_reviews` |
| R6.1.3 | Xem kết quả AI review | `ai_reviews`, `ai_findings` |
| R6.1.4 | Xem đối chiếu tiêu chí nghiệm thu | `ai_criterion_checks`, `acceptance_criteria` |
| R6.2.1 | Xử lý nhận xét AI | `ai_findings`, `finding_actions` |
| R6.2.2 | Xem lại nhận xét bị bác bỏ | `ai_findings`, `finding_actions` |
| R7.1.1 | Xem tổng quan dự án | `tasks`, `pull_requests`, `ai_findings` |

## 7. Phần để sau

Các chức năng hoàn thiện sẽ thêm bảng hoặc cột mới mà không phải sửa bảng đang có:

| Chức năng | Thêm gì |
|---|---|
| Sprint | Bảng `sprints`, cột `sprint_id` trong `tasks` |
| Nhãn, việc con, tệp đính kèm | Bảng riêng, trỏ tới `tasks` |
| Thông báo | Bảng `notifications` |
| Báo cáo ngày | Bảng `daily_reports` |
| Nhật ký hệ thống | Bảng `audit_logs` |
| Cấu hình quy tắc duyệt và AI | Bảng cấu hình, trỏ tới `projects` |

Các bảng được tạo dần theo từng sprint, không tạo hết một lần.
