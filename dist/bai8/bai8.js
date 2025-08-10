class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    setInfo(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id} | Title: ${this.title} | Author: ${this.author}`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện hiện không có sách.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(book => console.log(book.getInfo()));
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setInfo(newTitle, newAuthor);
            console.log(`Đã cập nhật sách có ID: ${id}`);
        }
        else {
            console.log(`Không tìm thấy sách với ID: ${id}`);
        }
    }
    searchBookByTitle(title) {
        const foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(title.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`Kết quả tìm kiếm với từ khóa "${title}":`);
            foundBooks.forEach(book => console.log(book.getInfo()));
        }
        else {
            console.log(`Không tìm thấy sách nào với từ khóa "${title}".`);
        }
    }
}
// ======= Demo =======
// Tạo 5 quyển sách
const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book(2, "Tuổi Thơ Dữ Dội", "Phùng Quán");
const book3 = new Book(3, "Tắt Đèn", "Ngô Tất Tố");
const book4 = new Book(4, "Chí Phèo", "Nam Cao");
const book5 = new Book(5, "Nhật Ký Trong Tù", "Hồ Chí Minh");
// Tạo thư viện và thêm sách
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.viewBooks();
console.log("\n Tìm kiếm 'Chí' ");
library.searchBookByTitle("Chí");
console.log("\n--- Tìm kiếm 'Ký' ");
library.searchBookByTitle("Ký");
console.log("\n Tìm kiếm 'Harry Potter' ");
library.searchBookByTitle("Harry Potter");
export {};
//# sourceMappingURL=bai8.js.map