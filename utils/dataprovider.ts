import fs from 'fs';
import {parse} from 'csv-parse'

export class DataProvider{

    static getTestDataFromJson(filepath: string):any[]{
        const data:any[] = JSON.parse(fs.readFileSync(filepath,'utf-8'))
        return data;
    }



  
    static getTestDataFromCsv(filepath: string):any{
        const data = parse(fs.readFileSync(filepath,'utf-8'))
        return data;
    }
  


}