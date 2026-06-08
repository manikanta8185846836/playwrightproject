import{test,expect} from '@playwright/test';
test('frame test',async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/');
    const framecount= page.frames();
    console.log(framecount.length);  //to find number of frames in page.

    //Approach using page.frame.

 const frame=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
 if(frame){

  await frame.locator('[name="mytext1"]').fill('mani');
}else

{

   console.log("it not a frame");
}
});

//Approach 2 wil framelocator option

test('frame test with frameLocator',async({page})=>{
await page.goto('https://ui.vision/demo/webtest/frames/');
const frame1 = page.frameLocator('[src="frame_1.html"]').locator('[name="mytext1"]');
await frame1.fill('advi');
});

//to switch to child frame

test.only('child frame',async({page})=>{
await page.goto('https://ui.vision/demo/webtest/frames/');
const frame3=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});
if(frame3){
await frame3.locator('[name="mytext3"]').fill('mani');
const child=frame3.childFrames();
console.log(frame3.childFrames().length)
const iframe=child[0].getByTitle('iframe inside frame:');

}else
{
    console.log("not a frame");
}
});