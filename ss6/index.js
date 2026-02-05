
let libraries = ["Toán", "Văn", "Anh"];

let loginAttempts = 0;
let maxAttempts = 3;
let isLoggedIn = false;
while (loginAttempts < maxAttempts) {
    let username = prompt(`ĐĂNG NHẬP (Lần ${loginAttempts + 1}/${maxAttempts})\nNhập Username (admin):`);
 
    if (username === null) break;

    let password = prompt("Nhập Password (12345):");
    if (password === null) break;

 
    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!");
        isLoggedIn = true;
        break;
    } else {
        alert("Sai thông tin! Vui lòng thử lại.");
        loginAttempts++;
}
if (isLoggedIn === false) {
    alert("Tài khoản bị khóa hoặc bạn đã hủy đăng nhập. F5 để chạy lại.");
} else {
    let isRunning = true;

    while (isRunning) {
        let input = prompt(`
=== QUẢN LÝ THƯ VIỆN ===
1. Nhập thêm lô sách mới
2. Hiển thị danh sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược kệ sách
6. Nhập kho nguồn khác
7. Thoát
------------------------
Nhập số để chọn chức năng:`);
        let choice = parseInt(input);

        switch (choice) {
            case 1:
                let strBooks = prompt("Nhập tên các sách, cách nhau bởi dấu phẩy (VD: Sử,Địa):");
                if (strBooks) {
                    let arrTemp = strBooks.split(",");
                    let count = 0;
                    for (let book of arrTemp) {
                        if (book.trim() !== "") {
                            libraries.push(book.trim());
                            count++;
                        }
                    }
                    alert("Đã thêm " + count + " cuốn sách.");
                }
                break;

            case 2:
                console.log("--- DANH SÁCH SÁCH ---");
                if (libraries.length === 0) {
                    console.log("Thư viện trống.");
                } else {
                    for (let i = 0; i < libraries.length; i++) {
                        console.log((i + 1) + ". " + libraries[i]);
                    }
                }
                alert("Đã in danh sách ra Console (F12).");
                break;

            case 3:
                let searchItem = prompt("Nhập tên sách cần tìm:");
                if (searchItem) {
                    let index = libraries.indexOf(searchItem);
                    
                    if (index !== -1) {
                        alert("Tìm thấy sách '" + searchItem + "' tại vị trí số " + index);
                    } else {
                        alert("Không tìm thấy sách này.");
                    }
                }
                break;

            case 4:
                let oldBook = prompt("Nhập tên sách cũ muốn sửa:");
                let idxUpdate = libraries.indexOf(oldBook);

                if (idxUpdate !== -1) {
                    let newBook = prompt("Nhập tên mới:");
                    if (newBook) {
                        libraries[idxUpdate] = newBook;
                        alert("Cập nhật thành công!");
                    }
                } else {
                    alert("Không tìm thấy sách cũ để sửa.");
                }
                break;

            case 5:
                libraries.reverse();
                console.log("--- DANH SÁCH SAU KHI ĐẢO ---");
                
                for (let idx in libraries) {
                    console.log("Vị trí " + idx + ": " + libraries[idx]);
                }
                alert("Đã đảo ngược và in ra Console.");
                break;

            case 6:
                let otherLibrary = ["Truyện tranh", "Tạp chí"];
                libraries = libraries.concat(otherLibrary);
                alert("Đã gộp thêm sách: " + otherLibrary.join(", "));
                break;

            case 7:
                alert("Hẹn gặp lại!");
                isRunning = false;
                break;

            default:
                alert("Vui lòng nhập số từ 1 đến 7.");
                break;
        }
    }
}