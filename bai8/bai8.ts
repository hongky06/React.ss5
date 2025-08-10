class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }

    public setInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `ID: ${this.id} | Title: ${this.title} | Author: ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public viewBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện hiện không có sách.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(book => console.log(book.getInfo()));
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setInfo(newTitle, newAuthor);
            console.log(`Đã cập nhật sách có ID: ${id}`);
        } else {
            console.log(`Không tìm thấy sách với ID: ${id}`);
        }
    }

    public searchBookByTitle(title: string): void {
        const foundBooks = this.books.filter(book =>
            book.getTitle().toLowerCase().includes(title.toLowerCase())
        );

        if (foundBooks.length > 0) {
            console.log(`Kết quả tìm kiếm với từ khóa "${title}":`);
            foundBooks.forEach(book => console.log(book.getInfo()));
        } else {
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
