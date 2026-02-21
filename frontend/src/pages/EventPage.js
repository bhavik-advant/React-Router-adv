import { Await, useLoaderData } from 'react-router-dom'
import EventsList from '../components/EventsList'
import { Suspense } from 'react';

export default function EventPage() {
    // here we fetched the data from the "loader" using "useLoaderData"
    // const data = useLoaderData();
    const { events } = useLoaderData();
    // if(data.isError){
    //     return <p>{data.message}</p>
    // }
    // const events = data.events;
    return (
        <>
            <Suspense fallback={<p style={{textAlign: 'center'}}>Loading...</p>}>
                <Await resolve={events}>
                    {(loadedEvents) => <EventsList events={loadedEvents} />}
                </Await>
            </Suspense>
            {/* <EventsList events={events} /> */}
        </>
    )
}

async function loadEvents() {
    const response = await fetch('http://localhost:8080/events')
    if (!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch events.' }), { status: 500 })
    } else {
        const resData = await response.json();
        return resData.events;
        // return response;
    }
}

// "defer" used before react-router version 7 
// export function loader() {
//     return defer({
//         events: loadEvents()
//     })
// }

// but from react router version 7 we can do the same behaviour by 
// directly returning an object 
// here as shown in below code
export async function loader() {
    return {
      events: loadEvents(),
    };
  }


// export async function loader() {
//     // we cannot use the hooks in this loader functions
//     //but all the browser functionalities we can use here in the loader
//     const response = await fetch('http://localhost:8080/events')
//     if (!response.ok) {
//         // return {isError : true , message : 'Could not fetch events'};
//         // throw {message : 'Could not fetch events'};
//         throw new Response(JSON.stringify({message : 'Could not fetch events.'}),{status : 500})
//         // throw json(
//         //     {message : 'Could not fetch events.'},{status : 500}
//         // );
//     } else {
//         // const resData = await response.json();//we can return the response simply so no need for this
//         // const res = new Response('any data' , {status : 201});// we can make Response object like this and return this
//         return response;
//     }
// }