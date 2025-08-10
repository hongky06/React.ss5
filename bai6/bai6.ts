class Book {
    private title: string;
    private author: string;
    constructor(tite: string, author: string) {
        this.title = tite;
        this.author = author;
    }

    public getInfo(): string {
        return `Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}

class Library  {
    private books : Book[] =[]

    public addbox (book:Book){
        this.books.push(book)
    }

        public viewBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách.");
        } else {
            console.log("Danh sách sách trong thư viện:");
            for (const book of this.books) {
                console.log(book.getInfo());
            }
        }
    }


}

const book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book("Lão Hạc", "Nam Cao");
const book3 = new Book("Không Gia Đình", "Hector Malot");
const book4 = new Book("Harry Potter", "J.K. Rowling");
const book5 = new Book("Đắc Nhân Tâm", "Dale Carnegie");

// Tạo thư viện
const library = new Library();

// Thêm sách vào thư viện
library.addbox(book1);
library.addbox(book2);
library.addbox(book3);
library.addbox(book4);
library.addbox(book5);

// Xem danh sách sách
library.viewBooks();