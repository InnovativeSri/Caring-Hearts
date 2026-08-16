
  const reviews = [
  {
    name: "Nishesh Gupta",
    time: "1 month ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "We had an episode in which we needed care from a caregiver. We reached out to Care24. We were assigned Neelam Sharma as a caregiver and care manager Aakanksha. Both have been very helpful..."
  },
  {
    name: "Priya Sharma",
    time: "2 months ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "Excellent service! The caregiver assigned to my mother was very professional and caring. Highly recommend Care24 to everyone looking for home healthcare..."
  },
  {
    name: "Rajesh Kumar",
    time: "3 months ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "Very satisfied with the nursing care provided. The nurse was punctual, professional and took great care of my father after his surgery..."
  },
  {
    name: "Rahul Verma",
    time: "3 weeks ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "Very satisfied with the home nursing service. The staff was friendly and provided excellent medical support."
  },
  {
    name: "Anita Mehta",
    time: "1 month ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "Booking was simple and the caregiver was experienced. My mother felt comfortable throughout the service."
  },
  {
    name: "Suresh Kumar",
    time: "2 months ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "Excellent elderly care service. The caregiver treated my grandfather with patience and compassion."
  },
  {
    name: "Pooja Nair",
    time: "5 days ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "Very reliable service. Customer support responded quickly and the nurse was highly professional."
  },
  {
    name: "Arjun Patel",
    time: "1 week ago",
    rating: "⭐⭐⭐⭐⭐",
    text: "One of the best home healthcare services. Timely support, polite staff, and affordable pricing."
  }
];

let currentReview = 0;

function showReview(index){
    document.querySelector(".reviewer h4").textContent =
        reviews[index].name;
    document.querySelector(".reviewer p").textContent =
        reviews[index].time;
    document.querySelector(".stars").innerHTML =
        reviews[index].rating + ' <span class="verified">✅</span>';
    document.getElementById("reviewText").textContent =
        reviews[index].text;
}

function nextReview(){
    currentReview++;
    if(currentReview >= reviews.length){
        currentReview = 0;
    }
    showReview(currentReview);
}

function prevReview(){
    currentReview--;
    if(currentReview < 0){
        currentReview = reviews.length - 1;
    }
    showReview(currentReview);
}

setInterval(nextReview, 5000);
showReview(currentReview);

function closeLoginForm() {
  document.getElementById('loginForm').classList.remove('show');
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (email === '' || password === '') {
    alert('Please enter email and password!');
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address!');
    return;
  }

  if (password.length < 6) {
    alert('Password must be at least 6 characters!');
    return;
  }

  alert('Login Successful! Welcome to Caring Hearts!');
  closeLoginForm();
}

function openLogin(event) {
    event.preventDefault();
    document.getElementById("loginForm").classList.add("show");
}

function closeLogin() {
    document.getElementById("loginForm").classList.remove("show");
}

document.getElementById('loginFormInner').addEventListener('submit', function(e){
  e.preventDefault();
  handleLogin();
});

const toggleBtn = document.getElementById('togglePass');
const passInput = document.getElementById('loginPassword');
toggleBtn.addEventListener('click', () => {
  const isHidden = passInput.type === 'password';
  passInput.type = isHidden ? 'text' : 'password';
  toggleBtn.textContent = isHidden ? 'Hide' : 'Show';
});

function toggleFaq(element) {
  const faqItem = element.parentElement;
  const isOpen = faqItem.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('open');
  });

  if (!isOpen) {
    faqItem.classList.add('open');
  }
}

function showTab(tabId, clickedLink) {
 
  document.querySelectorAll('.tab-content').forEach(function(tab) {
    tab.classList.remove('active');
  });

  document.getElementById(tabId).classList.add('active');

  
  document.querySelectorAll('.tab-link').forEach(function(link) {
    link.classList.remove('active');
  });
  clickedLink.classList.add('active');
}