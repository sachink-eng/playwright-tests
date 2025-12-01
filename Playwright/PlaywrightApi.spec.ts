import {test,expect} from '@playwright/test';
test("PLAYWRIGHT GET API TEST", async ({request})=>{
    const response = await request.get("https://reqres.in/api/users")
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    
})



test("PLAYWRIGHT POST API TEST", async ({ request }) => {
  const response = await request.post("https://reqres.in/api/users", {
    headers: {
      "x-api-key": "reqres-free-v1",
      "Content-Type": "application/json"
    },
    data: {
      "name": "SACHIN",
      "job": "QA Engineer"
    }
  });

  console.log(await response.text()); // Debug output
  expect(response.status()).toBe(201);  // Expected status code
});
