# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 03_Katalon-demo-cura.herokuapp.com\01_Katalon-demo-cura-Herokuapp-com.spec.ts >> Katalon Demo Cura Herokuapp.com
- Location: tests\03_Katalon-demo-cura.herokuapp.com\01_Katalon-demo-cura-Herokuapp-com.spec.ts:3:1

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://katalon-demo-cura.herokuapp.com/https://katalon-demo-cura.herokuapp.com/", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from  '@playwright/test';
  2  | 
  3  | test('Katalon Demo Cura Herokuapp.com', async({page})=> {
  4  | 
> 5  | page.goto("https://katalon-demo-cura.herokuapp.com/https://katalon-demo-cura.herokuapp.com/");
     |      ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  6  | 
  7  | page.pause();
  8  | 
  9  | });
  10 | 
  11 | 
```