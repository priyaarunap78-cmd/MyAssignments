function launchBrowser()
{
  let browsername = 'Chrome'
  if(browsername == 'Chrome')
  {
    console.log('The browser  is ',browsername); 
  }
  else{
    console.log('the browser is not chorme');
    
  }
}
launchBrowser()


function runTests(testType)
{
    //let testType = 'Smoke'
    switch(testType)
    {
        case 'smoke' :console.log('Test type is'+ testType)
        break;
        case 'sanity' : console.log('Test type is ' + testType);
        break;
        case 'regression' : console.log('test type is'+testType);
        break;
        default : console.log('smoke test in default');
        }
}
runTests("sanity")