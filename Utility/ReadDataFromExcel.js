import excel from 'exceljs'
export async function readMultipleData(sheetname,path){
    const book=new excel.Workbook();
    await book.xlsx.readFile(path)
    const sheet=book.getWorksheet(sheetname)
    
    let data=[]
    for(let row=1;row<=sheet.rowCount;row++){
        let rowdata=[];
        for(let col=1;col<=sheet.columnCount;col++){
            rowdata.push(sheet.getRow(row).getCell(col).value)
        }
     data.push(rowdata);
    }
  return data;
}
