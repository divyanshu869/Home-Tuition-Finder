import { Component } from '@angular/core';



@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  sendMsg(): void{
    alert('Message send Successfully')
  }
}
