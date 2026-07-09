# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practice.spec.ts >> cricbuzz
- Location: tests\practice.spec.ts:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTitle('title="India A vs Sri Lanka A, 4th Match - Need 210 to win "')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByTitle('title="India A vs Sri Lanka A, 4th Match - Need 210 to win "')

```

```yaml
- heading "Access Denied" [level=1]
- text: You don't have permission to access "http://www.cricbuzz.com/" on this server.
- paragraph: "Reference #18.de543f17.1781515313.ac29903c"
- paragraph: https://errors.edgesuite.net/18.de543f17.1781515313.ac29903c
```

# Test source

```ts
  1 | import{test,expect} from '@playwright/test'
  2 | 
  3 | test('cricbuzz',async({page})=>{
  4 | 
  5 | await page.goto('https://www.cricbuzz.com/');
> 6 | await expect(page.getByTitle('title="India A vs Sri Lanka A, 4th Match - Need 210 to win "')).toBeVisible();
    |                                                                                               ^ Error: expect(locator).toBeVisible() failed
  7 | 
  8 | 
  9 | })
```