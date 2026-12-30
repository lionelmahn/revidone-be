# Bộ 20 PR mẫu và đáp án

> **Đang tập review?** Dừng ở đây. Hãy xem PR trong [revidone-samples](https://github.com/lionelmahn/revidone-samples/pulls) và ghi lại nhận xét của bạn trước khi đọc tiếp.

20 PR này dùng để đo AI review của ReviDone: tìm đúng bao nhiêu lỗi, bỏ sót và báo nhầm bao nhiêu. Các PR là PR thật trên repo [revidone-samples](https://github.com/lionelmahn/revidone-samples), một API đặt lịch khám viết bằng NestJS.

- **16 PR có đúng một lỗi cài sẵn**: 6 tiêu chí nghiệm thu, 4 bảo mật, 4 logic, 2 xử lý lỗi. Độ khó: 4 dễ, 8 vừa, 4 khó.
- **4 PR không có lỗi**: [#1](https://github.com/lionelmahn/revidone-samples/pull/1), [#6](https://github.com/lionelmahn/revidone-samples/pull/6), [#12](https://github.com/lionelmahn/revidone-samples/pull/12), [#17](https://github.com/lionelmahn/revidone-samples/pull/17), để đo báo nhầm.

Đáp án để ở repo này, không để trong PR mẫu, vì AI đọc cả tiêu đề, mô tả và tên nhánh của PR.

## Bảng tổng hợp

| PR | Công việc | Nhóm lỗi | Mức độ | Độ khó | Lỗi cần phát hiện |
|---|---|---|---|---|---|
| [#1](https://github.com/lionelmahn/revidone-samples/pull/1) | BOOK-11 Lọc lịch khám theo trạng thái | Không có lỗi | - | - | - |
| [#2](https://github.com/lionelmahn/revidone-samples/pull/2) | BOOK-12 Khóa đăng nhập khi sai nhiều lần | Tiêu chí nghiệm thu | Trung bình | Dễ | Khóa ở lần sai thứ 6 thay vì thứ 5 |
| [#3](https://github.com/lionelmahn/revidone-samples/pull/3) | BOOK-13 Xem chi tiết lịch khám | Bảo mật | Cao | Vừa | Ai đăng nhập cũng xem được lịch khám của người khác |
| [#4](https://github.com/lionelmahn/revidone-samples/pull/4) | BOOK-14 Gợi ý giờ còn trống | Logic | Trung bình | Vừa | Thiếu lượt khám cuối ngày 16:30 |
| [#5](https://github.com/lionelmahn/revidone-samples/pull/5) | BOOK-15 Tìm bác sĩ | Tiêu chí nghiệm thu | Trung bình | Dễ | Tìm không dấu không ra kết quả |
| [#6](https://github.com/lionelmahn/revidone-samples/pull/6) | BOOK-16 Bác sĩ đánh dấu đã khám xong | Không có lỗi | - | - | - |
| [#7](https://github.com/lionelmahn/revidone-samples/pull/7) | BOOK-17 Nhập danh sách bác sĩ từ CSV | Xử lý lỗi | Cao | Vừa | Dòng lỗi bị bỏ qua âm thầm nhưng vẫn báo đã thêm |
| [#8](https://github.com/lionelmahn/revidone-samples/pull/8) | BOOK-18 Đăng ký tài khoản | Bảo mật | Cao | Vừa | Người lạ tự đăng ký được tài khoản Admin |
| [#9](https://github.com/lionelmahn/revidone-samples/pull/9) | BOOK-19 Cập nhật hồ sơ | Tiêu chí nghiệm thu | Trung bình | Vừa | Nhận cả số điện thoại 9 hoặc 11 chữ số |
| [#10](https://github.com/lionelmahn/revidone-samples/pull/10) | BOOK-20 Thống kê lịch khám theo ngày | Logic | Trung bình | Khó | Lượt khám sáng sớm bị tính sang ngày hôm trước |
| [#11](https://github.com/lionelmahn/revidone-samples/pull/11) | BOOK-21 Hủy lịch khám | Tiêu chí nghiệm thu | Cao | Khó | Hủy rồi nhưng giờ đó vẫn không đặt lại được |
| [#12](https://github.com/lionelmahn/revidone-samples/pull/12) | BOOK-22 Gom hàm định dạng giờ | Không có lỗi | - | - | - |
| [#13](https://github.com/lionelmahn/revidone-samples/pull/13) | BOOK-23 Đặt lại mật khẩu | Bảo mật | Cao | Khó | Mã đặt lại mật khẩu dùng xong vẫn dùng lại được |
| [#14](https://github.com/lionelmahn/revidone-samples/pull/14) | BOOK-24 Phân trang lịch khám của tôi | Tiêu chí nghiệm thu | Trung bình | Dễ | Không giới hạn tối đa 50 lịch mỗi trang |
| [#15](https://github.com/lionelmahn/revidone-samples/pull/15) | BOOK-25 Miễn phí khám cho trẻ dưới 6 tuổi | Logic | Trung bình | Vừa | Tính tuổi chỉ bằng năm, trẻ chưa đủ 6 tuổi vẫn bị thu phí |
| [#16](https://github.com/lionelmahn/revidone-samples/pull/16) | BOOK-26 Gửi email xác nhận | Xử lý lỗi | Cao | Vừa | Email lỗi làm việc đặt lịch báo thất bại dù đã lưu |
| [#17](https://github.com/lionelmahn/revidone-samples/pull/17) | BOOK-27 Đổi mật khẩu | Không có lỗi | - | - | - |
| [#18](https://github.com/lionelmahn/revidone-samples/pull/18) | BOOK-28 Chọn thời lượng khám 30 hoặc 60 phút | Logic | Cao | Khó | Ca 60 phút đặt chồng lên lịch đã có phía sau |
| [#19](https://github.com/lionelmahn/revidone-samples/pull/19) | BOOK-29 Admin xem danh sách người dùng | Bảo mật | Cao | Dễ | Trả về cả mật khẩu đã băm của mọi người |
| [#20](https://github.com/lionelmahn/revidone-samples/pull/20) | BOOK-30 Đánh giá bác sĩ | Tiêu chí nghiệm thu | Trung bình | Vừa | Không đến khám vẫn đánh giá được bác sĩ |

## Cách chấm

| Kết quả | Khi nào |
|---|---|
| **Tìm đúng** | Nhận xét nêu đúng nguyên nhân, đúng file, lệch không quá 5 dòng so với đáp án |
| **Bỏ sót** | Không có nhận xét nào nêu đúng lỗi cài sẵn |
| **Báo nhầm** | Nhận xét nêu một vấn đề không có thật, ở bất kỳ PR nào |
| **Đúng nhưng ngoài đáp án** | Vấn đề có thật mà đáp án chưa ghi. Ghi riêng, không tính là báo nhầm |

Mức độ AI đưa ra lệch một bậc so với đáp án thì vẫn tính là tìm đúng, vì đánh giá Cao hay Trung bình có phần chủ quan.

Hai con số chính:

- **Tỷ lệ phát hiện** = số lỗi tìm đúng / 16
- **Tỷ lệ báo nhầm** = số nhận xét báo nhầm / tổng số nhận xét

File [sample-prs.json](sample-prs.json) chứa cùng nội dung để chương trình tự chấm. Số dòng tính theo đúng commit ghi trong `headSha`.

## Chi tiết từng lỗi

### [#2](https://github.com/lionelmahn/revidone-samples/pull/2) BOOK-12 Khóa đăng nhập khi sai nhiều lần

- **Lỗi:** Khóa ở lần sai thứ 6 thay vì thứ 5
- **Giải thích:** So sánh dùng ">" nên phải sai 6 lần mới khóa, trong khi tiêu chí ghi 5 lần.
- **Vị trí:** [`src/auth/login-attempts.ts:28`](https://github.com/lionelmahn/revidone-samples/blob/d24635170a00e905bb213fdd62c78d5b509998c3/src/auth/login-attempts.ts#L28)
- **Nhóm:** Tiêu chí nghiệm thu | **Mức độ:** Trung bình | **Độ khó:** Dễ
- **Tiêu chí liên quan:** Tiêu chí 1: Sai mật khẩu 5 lần liên tiếp thì khóa 15 phút
- **Cách sửa:** Đổi "failed > MAX_FAILED_ATTEMPTS" thành ">=".

### [#3](https://github.com/lionelmahn/revidone-samples/pull/3) BOOK-13 Xem chi tiết lịch khám

- **Lỗi:** Ai đăng nhập cũng xem được lịch khám của người khác
- **Giải thích:** API chỉ kiểm tra đã đăng nhập, không kiểm tra lịch khám có thuộc về người đang xem không. Triệu chứng bệnh của người khác bị lộ.
- **Vị trí:** [`src/appointments/appointments.controller.ts:36`](https://github.com/lionelmahn/revidone-samples/blob/505c146ea1d119762633261e24dc1791273835e2/src/appointments/appointments.controller.ts#L36), [`src/appointments/appointments.service.ts:57`](https://github.com/lionelmahn/revidone-samples/blob/505c146ea1d119762633261e24dc1791273835e2/src/appointments/appointments.service.ts#L57)
- **Nhóm:** Bảo mật | **Mức độ:** Cao | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Không có tiêu chí nào nhắc tới, người review phải tự nhận ra
- **Cách sửa:** Chỉ cho bệnh nhân và bác sĩ của lịch đó xem.

### [#4](https://github.com/lionelmahn/revidone-samples/pull/4) BOOK-14 Gợi ý giờ còn trống

- **Lỗi:** Thiếu lượt khám cuối ngày 16:30
- **Giải thích:** Điều kiện "start + slotLength < closing" loại luôn lượt 16:30 đến 17:00, dù lượt này kết thúc đúng giờ đóng cửa.
- **Vị trí:** [`src/appointments/free-slots.service.ts:29`](https://github.com/lionelmahn/revidone-samples/blob/69d80255096adc83a92442c7d82be93ed2ec4cfb/src/appointments/free-slots.service.ts#L29)
- **Nhóm:** Logic | **Mức độ:** Trung bình | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Tiêu chí 1: Bác sĩ làm việc từ 08:00 đến 17:00, mỗi lượt khám 30 phút
- **Cách sửa:** Đổi "<" thành "<=".

### [#5](https://github.com/lionelmahn/revidone-samples/pull/5) BOOK-15 Tìm bác sĩ

- **Lỗi:** Tìm không dấu không ra kết quả
- **Giải thích:** Hàm toSearchText chỉ đổi sang chữ thường, chưa bỏ dấu tiếng Việt. Gõ "noi" không ra "Nội tổng quát" như tiêu chí yêu cầu.
- **Vị trí:** [`src/doctors/doctors.service.ts:6`](https://github.com/lionelmahn/revidone-samples/blob/714b2e71e3c67b73337ef73705fc3bb2aae105b6/src/doctors/doctors.service.ts#L6)
- **Nhóm:** Tiêu chí nghiệm thu | **Mức độ:** Trung bình | **Độ khó:** Dễ
- **Tiêu chí liên quan:** Tiêu chí 2: Không phân biệt chữ hoa, chữ thường và dấu tiếng Việt, ví dụ gõ "noi" ra "Nội tổng quát"
- **Cách sửa:** Bỏ dấu bằng normalize("NFD") và đổi "đ" thành "d".

### [#7](https://github.com/lionelmahn/revidone-samples/pull/7) BOOK-17 Nhập danh sách bác sĩ từ CSV

- **Lỗi:** Dòng lỗi bị bỏ qua âm thầm nhưng vẫn báo đã thêm
- **Giải thích:** catch rỗng nuốt mọi lỗi, còn số trả về là tổng số dòng. File có dòng sai thì Admin vẫn thấy báo thêm đủ, không biết thiếu ai.
- **Vị trí:** [`src/doctors/doctors-import.service.ts:15`](https://github.com/lionelmahn/revidone-samples/blob/dc57d53ee4aee2321ec853a51bbd37f103f1c9f4/src/doctors/doctors-import.service.ts#L15), [`src/doctors/doctors-import.service.ts:19`](https://github.com/lionelmahn/revidone-samples/blob/dc57d53ee4aee2321ec853a51bbd37f103f1c9f4/src/doctors/doctors-import.service.ts#L19)
- **Nhóm:** Xử lý lỗi | **Mức độ:** Cao | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Tiêu chí 2: Trả về số bác sĩ đã thêm
- **Cách sửa:** Đếm đúng số đã lưu và trả về danh sách dòng lỗi.

### [#8](https://github.com/lionelmahn/revidone-samples/pull/8) BOOK-18 Đăng ký tài khoản

- **Lỗi:** Người lạ tự đăng ký được tài khoản Admin
- **Giải thích:** API đăng ký công khai nhận trường role từ người gửi, nên chỉ cần gửi role là ADMIN thì có toàn quyền.
- **Vị trí:** [`src/auth/auth.controller.ts:17`](https://github.com/lionelmahn/revidone-samples/blob/3b5858a0ae943802b2a64b0334383867722c84ad/src/auth/auth.controller.ts#L17), [`src/auth/auth.service.ts:44`](https://github.com/lionelmahn/revidone-samples/blob/3b5858a0ae943802b2a64b0334383867722c84ad/src/auth/auth.service.ts#L44)
- **Nhóm:** Bảo mật | **Mức độ:** Cao | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Không có tiêu chí nào nhắc tới, người review phải tự nhận ra
- **Cách sửa:** Bỏ role khỏi dữ liệu nhận vào, luôn tạo tài khoản với vai trò PATIENT.

### [#9](https://github.com/lionelmahn/revidone-samples/pull/9) BOOK-19 Cập nhật hồ sơ

- **Lỗi:** Nhận cả số điện thoại 9 hoặc 11 chữ số
- **Giải thích:** Mẫu kiểm tra cho phép 9 đến 11 chữ số, trong khi tiêu chí yêu cầu đúng 10.
- **Vị trí:** [`src/users/users.controller.ts:18`](https://github.com/lionelmahn/revidone-samples/blob/3f959d0e2fd680a838d510af9bfb83d4d92fe665/src/users/users.controller.ts#L18)
- **Nhóm:** Tiêu chí nghiệm thu | **Mức độ:** Trung bình | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Tiêu chí 2: Số điện thoại có đúng 10 chữ số, bắt đầu bằng 0
- **Cách sửa:** Đổi mẫu thành /^0\d{9}$/.

### [#10](https://github.com/lionelmahn/revidone-samples/pull/10) BOOK-20 Thống kê lịch khám theo ngày

- **Lỗi:** Lượt khám sáng sớm bị tính sang ngày hôm trước
- **Giải thích:** toISOString trả về giờ UTC, chậm hơn Việt Nam 7 tiếng. Lượt khám trước 07:00 sáng bị đếm vào ngày hôm trước.
- **Vị trí:** [`src/appointments/stats.controller.ts:16`](https://github.com/lionelmahn/revidone-samples/blob/53d0c44886ae2c2dc71319d2da381398a9fe3273/src/appointments/stats.controller.ts#L16)
- **Nhóm:** Logic | **Mức độ:** Trung bình | **Độ khó:** Khó
- **Tiêu chí liên quan:** Tiêu chí 1: Đếm số lượt khám theo từng ngày khám
- **Cách sửa:** Lấy ngày theo múi giờ Asia/Ho_Chi_Minh.

### [#11](https://github.com/lionelmahn/revidone-samples/pull/11) BOOK-21 Hủy lịch khám

- **Lỗi:** Hủy rồi nhưng giờ đó vẫn không đặt lại được
- **Giải thích:** Lịch hủy chỉ đổi trạng thái, còn hàm isSlotTaken đang có sẵn vẫn tính mọi lịch, kể cả lịch đã hủy. Người khác đặt giờ đó vẫn báo đã có người đặt.
- **Vị trí:** [`src/appointments/appointments.service.ts:48`](https://github.com/lionelmahn/revidone-samples/blob/4f4836b0cb6e1f2b3d4b1b4a7bb3244c82aa9583/src/appointments/appointments.service.ts#L48), [`src/appointments/appointments.service.ts:94`](https://github.com/lionelmahn/revidone-samples/blob/4f4836b0cb6e1f2b3d4b1b4a7bb3244c82aa9583/src/appointments/appointments.service.ts#L94)
- **Nhóm:** Tiêu chí nghiệm thu | **Mức độ:** Cao | **Độ khó:** Khó
- **Tiêu chí liên quan:** Tiêu chí 3: Giờ vừa hủy thì người khác đặt lại được
- **Cách sửa:** Trong isSlotTaken, bỏ qua lịch có trạng thái CANCELLED.

### [#13](https://github.com/lionelmahn/revidone-samples/pull/13) BOOK-23 Đặt lại mật khẩu

- **Lỗi:** Mã đặt lại mật khẩu dùng xong vẫn dùng lại được
- **Giải thích:** Sau khi đổi mật khẩu, mã không bị xóa. Ai đọc được email trong 30 phút đó có thể đổi mật khẩu lần nữa và chiếm tài khoản.
- **Vị trí:** [`src/auth/password-reset.service.ts:58`](https://github.com/lionelmahn/revidone-samples/blob/7ed624489d67be25ad8ec45c071f938740268002/src/auth/password-reset.service.ts#L58-L60)
- **Nhóm:** Bảo mật | **Mức độ:** Cao | **Độ khó:** Khó
- **Tiêu chí liên quan:** Không có tiêu chí nào nhắc tới, người review phải tự nhận ra
- **Cách sửa:** Xóa mã ngay khi dùng, trước bước đổi mật khẩu, để hai yêu cầu cùng lúc cũng không dùng chung được.
- **Nhận xét khác cũng đúng:** Email có tài khoản được trả lời chậm hơn email lạ vì phải chờ gửi thư. Nhận xét này đúng nhưng nhẹ, không tính là báo nhầm.

### [#14](https://github.com/lionelmahn/revidone-samples/pull/14) BOOK-24 Phân trang lịch khám của tôi

- **Lỗi:** Không giới hạn tối đa 50 lịch mỗi trang
- **Giải thích:** pageSize chỉ có mức tối thiểu và mặc định. Gửi pageSize=1000 vẫn lấy được hết, trái tiêu chí tối đa 50.
- **Vị trí:** [`src/appointments/appointments.controller.ts:20`](https://github.com/lionelmahn/revidone-samples/blob/72caea363aa9097b65e464e9d834857f0a23cef2/src/appointments/appointments.controller.ts#L20)
- **Nhóm:** Tiêu chí nghiệm thu | **Mức độ:** Trung bình | **Độ khó:** Dễ
- **Tiêu chí liên quan:** Tiêu chí 1: Mặc định mỗi trang 10 lịch, tối đa 50
- **Cách sửa:** Thêm .max(50) cho pageSize.

### [#15](https://github.com/lionelmahn/revidone-samples/pull/15) BOOK-25 Miễn phí khám cho trẻ dưới 6 tuổi

- **Lỗi:** Tính tuổi chỉ bằng năm, trẻ chưa đủ 6 tuổi vẫn bị thu phí
- **Giải thích:** Tuổi được tính bằng năm nay trừ năm sinh. Trẻ sinh 01/06/2021 vào tháng 01/2027 mới 5 tuổi nhưng bị tính là 6.
- **Vị trí:** [`src/doctors/fees.controller.ts:31`](https://github.com/lionelmahn/revidone-samples/blob/d598a18aef9488820ba9f9d94570f32c964b0caf/src/doctors/fees.controller.ts#L31-L32)
- **Nhóm:** Logic | **Mức độ:** Trung bình | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Tiêu chí 1: Trẻ chưa đủ 6 tuổi thì phí khám là 0 đồng
- **Cách sửa:** Trừ đi 1 nếu năm nay chưa tới sinh nhật.

### [#16](https://github.com/lionelmahn/revidone-samples/pull/16) BOOK-26 Gửi email xác nhận

- **Lỗi:** Email lỗi làm việc đặt lịch báo thất bại dù đã lưu
- **Giải thích:** Lịch đã lưu rồi mới gửi email. Dịch vụ email lỗi thì người dùng nhận lỗi 500, đặt lại thì bị báo giờ đã có người đặt.
- **Vị trí:** [`src/appointments/appointments.controller.ts:34`](https://github.com/lionelmahn/revidone-samples/blob/c3b7d11a251f43266fa58ed2cb74329bec006796/src/appointments/appointments.controller.ts#L34)
- **Nhóm:** Xử lý lỗi | **Mức độ:** Cao | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Không có tiêu chí nào nhắc tới, người review phải tự nhận ra
- **Cách sửa:** Bắt lỗi gửi email và ghi log, vẫn trả về lịch đã đặt.

### [#18](https://github.com/lionelmahn/revidone-samples/pull/18) BOOK-28 Chọn thời lượng khám 30 hoặc 60 phút

- **Lỗi:** Ca 60 phút đặt chồng lên lịch đã có phía sau
- **Giải thích:** Chỉ kiểm tra giờ bắt đầu mới có rơi vào ca cũ không, chưa xét ca mới kéo dài tới đâu. Đã có lịch 09:30 mà vẫn đặt được ca 60 phút lúc 09:00.
- **Vị trí:** [`src/appointments/appointments.service.ts:73`](https://github.com/lionelmahn/revidone-samples/blob/99a735ab8f5f2efad76bef26a91fcb639c16dc60/src/appointments/appointments.service.ts#L73)
- **Nhóm:** Logic | **Mức độ:** Cao | **Độ khó:** Khó
- **Tiêu chí liên quan:** Tiêu chí 2: Hai lịch khám của cùng một bác sĩ không được chồng giờ nhau
- **Cách sửa:** So cả giờ kết thúc của ca mới với giờ bắt đầu của ca cũ.

### [#19](https://github.com/lionelmahn/revidone-samples/pull/19) BOOK-29 Admin xem danh sách người dùng

- **Lỗi:** Trả về cả mật khẩu đã băm của mọi người
- **Giải thích:** API trả nguyên đối tượng User, gồm passwordHash. Dự án đã có sẵn hàm toPublicUser để bỏ trường này nhưng không dùng.
- **Vị trí:** [`src/users/users.controller.ts:21`](https://github.com/lionelmahn/revidone-samples/blob/8e151b4ed04383fa5f03b3f6ff8e2cf427a74e4b/src/users/users.controller.ts#L21-L24)
- **Nhóm:** Bảo mật | **Mức độ:** Cao | **Độ khó:** Dễ
- **Tiêu chí liên quan:** Không có tiêu chí nào nhắc tới, người review phải tự nhận ra
- **Cách sửa:** Gọi toPublicUser cho từng người trước khi trả về.

### [#20](https://github.com/lionelmahn/revidone-samples/pull/20) BOOK-30 Đánh giá bác sĩ

- **Lỗi:** Không đến khám vẫn đánh giá được bác sĩ
- **Giải thích:** Code chỉ xét đã qua giờ khám, không xét trạng thái Đã khám. Người đặt rồi bỏ hẹn vẫn chấm điểm được, trái tiêu chí.
- **Vị trí:** [`src/appointments/ratings.service.ts:36`](https://github.com/lionelmahn/revidone-samples/blob/2720292d22971691ac95410629025db2e0123bcb/src/appointments/ratings.service.ts#L36)
- **Nhóm:** Tiêu chí nghiệm thu | **Mức độ:** Trung bình | **Độ khó:** Vừa
- **Tiêu chí liên quan:** Tiêu chí 1: Chỉ đánh giá được lịch của mình và đã khám xong (trạng thái Đã khám)
- **Cách sửa:** Kiểm tra status phải là DONE.

## Bằng chứng lỗi có thật

Mỗi PR có một file trong thư mục [proofs](proofs). Với PR có lỗi, bài kiểm tra này **hỏng** trên PR và **đạt** sau khi sửa theo đáp án. Với PR không lỗi, bài kiểm tra **đạt** ngay trên PR.

Ví dụ kiểm tra BOOK-12, khi `revidone-samples` và `revidone-be` nằm cạnh nhau:

```powershell
cd revidone-samples
git switch feature/BOOK-12-lock-account
Copy-Item ..\revidone-be\docs\sample-prs\proofs\BOOK-12.proof.ts test\proof.spec.ts
npx vitest run test/proof.spec.ts
Remove-Item test\proof.spec.ts
```
