const API_URL = "https://cloudflare-contact-workers.geta1972.workers.dev/";

class Main{
  constructor(){
    this.init()
  }

  get target_elm(){
    return document.getElementById("inquiryForm")
  }

  init(){
    if(!this.target_elm){return}
    this.target_elm.addEventListener("submit", this.submit.bind(this))
  }

  async submit(event){
    event.preventDefault();

    const form = event.target;
    const result = document.getElementById("result");

    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || "送信に失敗しました");
      }

      result.textContent = responseData.message;
      form.reset();

    } catch (error) {
      result.textContent = error.message;
    }
  }
}

switch(document.readyState){
  case "complete":
  case "interactive":
    new Main();break
  default:
    window.addEventListener("DOMContentLoaded",(()=>new Main()))
}