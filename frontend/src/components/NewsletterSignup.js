import { useFetcher } from 'react-router-dom';
import classes from './NewsletterSignup.module.css';
import { useEffect } from 'react';

function NewsletterSignup() {
    const fetcher = useFetcher();
    const { data , state } = fetcher;

    useEffect(()=>{
        if(state === 'idle' && data && data.message){
            window.alert(data.message);
        }
    },[data , state])

  return (
    <fetcher.Form method="post" action='/newsletter' className={classes.newsletter}>
      <input
        type="email"
        placeholder="Sign up for newsletter..."
        aria-label="Sign up for newsletter"
      />
      <button>Sign up</button>
    </fetcher.Form>
  );
}

export default NewsletterSignup;

// if we "Form" after submitting the form the page will redirected
// for ex here in this form if we use the "Form" then by submitting the form
//the page will be redirected to the "/newsletter" path

// so to avoid this we use the "useFetcher" hook from react-router-dom
// and used "fetcher.Form"