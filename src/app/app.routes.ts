import { Routes } from '@angular/router';
import { About } from './home-page/about/about';
import { HomePage } from './home-page/home-page';
import { Contact } from './home-page/contact/contact';
import { FindTutor } from './home-page/find-tutor/find-tutor';
import { BecomeTutor } from './home-page/become-tutor/become-tutor';
import { MyRequest } from './home-page/find-tutor/my-request/my-request';
import { Settings } from './home-page/find-tutor/settings/settings';
import { Login } from './home-page/login/login';


export const routes: Routes = [
    {path:'', component:HomePage},
    {path:"about" , component:About},
    {path:'contact', component:Contact},
    {path:'find-tutor', component:FindTutor},
    {path:'become-tutor', component:BecomeTutor},
    {path:'my-request', component: MyRequest},
    {path:'settings' , component: Settings},
    {path:'login', component:Login}
];
