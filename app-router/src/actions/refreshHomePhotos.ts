'use server'

import { updateTag } from 'next/cache';


export async function refreshHomePhotos(){
  updateTag('home-photos');
}












