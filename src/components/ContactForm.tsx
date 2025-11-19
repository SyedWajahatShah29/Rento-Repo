import React from 'react';

const ContactForm = () => {
  return (
    <>
    <section className='contact-form'>
        <div className='form-wrapper'>
            <form action="#">
                <label>Email</label>
                <input type="email" name="mail" id="mail" placeholder='rm49@gmail.com'/>

                <label>First Name</label>
                <input type="text" name="fname" id="fname" placeholder='Rashid'/>

                <label>Last Name</label>
                <input type="text" name="lname" id="lname" placeholder='Hameed'/>

                <label>Role</label>
                <input type="text" name="role" id="role" placeholder='Select Role' />

                <label>Phone No.</label>
                <input type="tel" name="phn" id="phn" placeholder='+922345678' />

                <label>Message</label>
                <textarea name="msg" id="msg" rows={4} placeholder='write a message'></textarea>
                
                <div className='acknowledgement d-flex align-items-center justify-content-center'>
                  <input type="checkbox" name='checkboxbutton' id='checkboxbutton' required/>
                  <p>I agree to receive other communications from Rento.</p>
                </div>
                <button type='submit'>Submit</button>
            </form>
        </div>

    </section>
      
    </>
  );
}

export default ContactForm;
