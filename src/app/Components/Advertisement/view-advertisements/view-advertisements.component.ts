import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdvertisementService } from '../../../Services/advertisement.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-advertisements',
  imports: [CommonModule],
  templateUrl: './view-advertisements.component.html',
  styleUrl: './view-advertisements.component.css'
})

export class ViewAdvertisementsComponent implements OnInit
{
  advertisements: any = [];

  constructor(private router:Router, private advertisementService: AdvertisementService){}

  ngOnInit(): void 
  {
    debugger;
    this.advertisementService.getAdvertisements().subscribe(data=> this.advertisements = data.result);
  }

  createAdvertisement()
  {
    this.router.navigate(['createAdvertisement']);
  }

  editAdvertisement(id: number)
  {
    this.router.navigate(['advertisements', id]);
  }

}
