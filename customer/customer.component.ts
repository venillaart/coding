import { Component, OnInit } from '@angular/core';
import { BookService } from '../book.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {
    books: Array<any> = [];
     status:string='';

  constructor(private bookService: BookService) { }

    
  ngOnInit(): void {
      this.display();
      this.bookService.statusUpdated.subscribe((data: string) =>
      {
          this.status = data;
      });
  
  // Fill the code
  }

    display(): void{
        this.books = this.bookService.getBooks();
     
    }

}
