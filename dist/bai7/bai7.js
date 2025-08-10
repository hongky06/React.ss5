class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
    updateInfo(title, author) {
        this.title = title;
        this.author = author;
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
            console.log("Thư viện hiện đang trống.");
            return;
        }
        this.books.forEach(book => console.log(book.getInfo()));
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor);
            console.log(`Đã cập nhật sách có ID: ${id}`);
        }
        else {
            console.log(` Không tìm thấy sách có ID: ${id}`);
        }
    }
}
//  Khởi tạo 
const library = new Library();
const book1 = new Book(1, "Harry Potter", "J.K. Rowling");
const book2 = new Book(2, "Doraemon", "Fujiko F. Fujio");
const book3 = new Book(3, "Sherlock Holmes", "Arthur Conan Doyle");
const book4 = new Book(4, "The Hobbit", "J.R.R. Tolkien");
const book5 = new Book(5, "One Piece", "Eiichiro Oda");
//  Thêm vào thư viện 
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
//  Xem danh sách ban đầu 
console.log("📚 Danh sách ban đầu:");
library.viewBooks();
// Sửa thông tin sách 
library.updateBookById(3, "Sherlock Holmes: Tập đặc biệt", "A.C. Doyle");
//danh sách sau khi sửa 
console.log(" Danh sách sau khi sửa:");
library.viewBooks();
export {};
//# sourceMappingURL=bai7.js.map