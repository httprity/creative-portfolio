// Carousel projects shown on the page.
// To add one: put its slides in assets/images/<id>/ and add an entry below.
// ig:true renders it as an Instagram post (4:5); otherwise it is a Facebook post.

const PROJECTS = [
  { id:"offduty-uniform", name:"The Off-Duty Edit", tag:"Fashion campaign · Instagram", color:"#C9302C", time:"3d", ig:true, handle:"atelieroffduty",
    caption:"If your closet is full but you still have nothing to wear… 👀 Meet the off-duty uniform: twelve pieces designed to work together, every single day.",
    slides:[["assets/images/offduty-uniform/01.jpg","But you still have nothing to wear"],["assets/images/offduty-uniform/02.jpg","Most closets are built on trends"],["assets/images/offduty-uniform/03.jpg","What do you actually reach for every week?"],["assets/images/offduty-uniform/04.jpg","You need the right ones"],["assets/images/offduty-uniform/05.jpg","Meet the off-duty edit uniform"]] },
  { id:"offduty-drop", name:"Off-Duty New Drop", tag:"Fashion launch · Instagram", color:"#6E8FB8", time:"6d", ig:true, handle:"atelieroffduty",
    caption:"New drop just landed 🛍️ The Off-Duty Edit is live. Swipe before your size is gone.",
    slides:[["assets/images/offduty-drop/01.jpg","New drop just landed"],["assets/images/offduty-drop/02.jpg","Main character energy"],["assets/images/offduty-drop/03.jpg","Add to cart"],["assets/images/offduty-drop/04.jpg","Your cart misses you"]] },
  { id:"briefly", name:"Briefly", tag:"News website", color:"#F4C21B", time:"1w",
    caption:"What if reading online felt like reading a <b>newspaper</b> again? 📰 Six slides on how Briefly brings print back.",
    url:"briefly.themex.io", cta:"Read more",
    slides:[["assets/images/briefly/01-opening.png","What if reading online felt like a newspaper?"],["assets/images/briefly/02-intention.png","We wanted to bring back a familiar feeling"],["assets/images/briefly/03-visual-decisions.png","Even the little details had a purpose"],["assets/images/briefly/04-interaction.png","We made highlighting part of the experience"],["assets/images/briefly/05-design-tradeoff.png","We kept the character, not the clutter"],["assets/images/briefly/06-outcome.png","An old feeling in a new format"]] },
  { id:"serene", name:"Serene", tag:"Therapy & wellness website", color:"#3E8E5E", time:"2w",
    caption:"Move through life a little <b>lighter</b> 🌿 A calm, human website for therapists and wellness practices.",
    url:"serene.themex.io", cta:"Book now",
    slides:[["assets/images/serene/01.jpg","Move through life a little lighter"],["assets/images/serene/02.jpg","Six services, one gentle grid"],["assets/images/serene/03.jpg","Three soft steps"],["assets/images/serene/04.jpg","You deserve a softer way forward"]] },

  { id:"cravial", name:"Cravial", tag:"Restaurant website", color:"#E2483D", time:"2d",
    caption:"Can a website make you <b>hungry</b>? 🍔 We think so. Meet Cravial, a restaurant site built to make you crave.",
    url:"cravial.themex.io", cta:"Order now",
    slides:[["assets/images/cravial/01-intention.png","Can a website make you hungry?"],["assets/images/cravial/02-visual-language.png","We eat with our eyes first"],["assets/images/cravial/03-website-experience.png","Something delicious on every screen"],["assets/images/cravial/04-served-together.png","Good food. Good design."]] },
  { id:"mayfield", name:"Mayfield", tag:"Real estate website", color:"#F08A3C", time:"5d",
    caption:"What makes a house feel like <b>home</b>? 🏡 Mayfield lets the architecture do the talking.",
    url:"mayfield.themex.io", cta:"Learn more",
    slides:[["assets/images/mayfield/01-intention.png","What makes a house feel like home?"],["assets/images/mayfield/02-architecture.png","We let the architecture do the talking"],["assets/images/mayfield/03-property-details.png","The details matter, too"],["assets/images/mayfield/04-outcome.png","Good homes deserve a good first impression"]] },
];
