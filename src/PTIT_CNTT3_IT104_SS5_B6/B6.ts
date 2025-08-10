class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    getId(): number {
        return this.id;
    }

    getTitle(): string {
        return this.title;
    }

    getInfo(): string {
        return `${this.id}: ${this.title} - ${this.author}`;
    }

    updateInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    viewBooks(): void {
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }

    updateBookById(id: number, newTitle: string, newAuthor: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor);
        }
    }

    searchByTitle(keyword: string): void {
        const found = this.books.filter(b => 
            b.getTitle().toLowerCase().includes(keyword.toLowerCase())
        );
        if (found.length === 0) {
            console.log("Không tìm thấy sách.");
        } else {
            found.forEach(b => console.log(b.getInfo()));
        }
    }
}

const book1 = new Book(1, "Book One", "Author A");
const book2 = new Book(2, "Book Two", "Author B");
const book3 = new Book(3, "Book Three", "Author C");
const book4 = new Book(4, "Another Story", "Author D");
const book5 = new Book(5, "One More Book", "Author E");

const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

console.log("Danh sách ban đầu:");
library.viewBooks();

library.updateBookById(3, "Updated Book Three", "Updated Author C");
console.log("\nDanh sách sau khi cập nhật sách có id = 3:");
library.viewBooks();

console.log("\nKết quả tìm kiếm với từ khóa 'one':");
library.searchByTitle("one");
