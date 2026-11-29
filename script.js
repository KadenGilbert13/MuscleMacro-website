(() => {
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav');
  if(menu && nav){menu.addEventListener('click', () => {const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.textContent=opened?'Close menu':'Menu';});}
  const steps = [
    {title:'Sign in to MuscleMacro',desc:'Open the app, enter your email and password, then tap Login. New users can choose Create Account.',image:'assets/login.webp',alt:'MuscleMacro Welcome Back login page'},
    {title:'Create an account',desc:'For a new account, enter your first name, username, email, and password; confirm your email and password before selecting Create Account.',image:'assets/create-account.webp',alt:'MuscleMacro create account page with registration fields'},
    {title:'Navigate your home dashboard',desc:'The Home screen shows daily calorie and step targets and your next training session. Use the bottom tabs to switch to Exercises, Meals, or Community, or select Start Now to access training.',image:'assets/home.webp',alt:'MuscleMacro dashboard displaying a powerlifting session, step tracker, and calorie tracker'},
    {title:'Browse the exercise library',desc:'Select the Exercises tab to search movements. Each entry describes its primary muscles and how to perform the movement; tap View 3D Demo to see the available animated exercise demonstration, or Add to choose the exercise.',image:'assets/exercises.webp',alt:'MuscleMacro exercise library with bench press instructions and View 3D Demo button'},
    {title:'Track calories and macronutrients',desc:'Open Meals to check your daily protein, carbohydrate, fat, and calorie targets. Use the + button to add food, and Edit to update your calorie goal.',image:'assets/meals.webp',alt:'MuscleMacro Meals screen showing macro targets, calorie goal and add food button'},
    {title:'Connect in the community',desc:'Open Community to write a short workout update, select an emoji reaction, and tap Post. Scroll down to browse recent activity shared by other users.',image:'assets/community.webp',alt:'MuscleMacro Community page with post composer and recent activity'}
  ];
  const buttons=[...document.querySelectorAll('[data-step]')];
  const heading=document.querySelector('#step-heading'),desc=document.querySelector('#step-description'),photo=document.querySelector('#step-image');
  let current=0;
  function render(i){
    if(!heading||!desc||!photo)return;
    current=Math.max(0,Math.min(steps.length-1,i));
    const step=steps[current];
    heading.textContent=step.title;desc.textContent=step.desc;
    photo.src=step.image;photo.alt=step.alt;
    buttons.forEach((button,index)=>{
      button.classList.toggle('active',index===current);
      button.setAttribute('aria-current',index===current?'step':'false');
    });
    const prev=document.querySelector('#previous-step'),next=document.querySelector('#next-step');
    if(prev)prev.disabled=current===0;
    if(next)next.disabled=current===steps.length-1;
  }
  buttons.forEach(button=>button.addEventListener('click',()=>render(Number(button.dataset.step))));
  document.querySelector('#previous-step')?.addEventListener('click',()=>render(current-1));
  document.querySelector('#next-step')?.addEventListener('click',()=>render(current+1));
  if(buttons.length)render(0);
})();
