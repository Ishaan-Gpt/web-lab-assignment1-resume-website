
$(document).ready(function(){
  // fade in cards
  $('.card').hide().each(function(i){$(this).delay(150*i).fadeIn(600);});
  // accordion (slideToggle)
  $('.acc-head').click(function(){ $(this).next('.acc-body').slideToggle(350); });
  // tabs
  $('.tabs button').click(function(){
    $('.tabs button').removeClass('on'); $(this).addClass('on');
    $('.tab-pane').removeClass('on'); $('#'+$(this).data('tab')).addClass('on').hide().fadeIn(400);
  });
  // show/hide contact details
  $('#toggleContact').click(function(){ $('#contactDetails').slideToggle(400); });
  // contact form validation (JS + jQuery)
  $('#contactForm').submit(function(e){
    e.preventDefault();
    var name=$('#cname').val().trim(), email=$('#cemail').val().trim(), msg=$('#cmsg').val().trim();
    if(!name||!msg){ alert('Please fill in your name and message.'); return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ alert('Please enter a valid email address.'); return; }
    $('#formResult').html('<p><strong>Thank you, '+$('<div>').text(name).html()+'.</strong> Your message has been recorded.</p>').hide().fadeIn(500);
    this.reset();
  });
});
