import React from "react";

function Contact() {
  return (
    <>

    <div className="flex justify-center items-center min-h-screen ">
        <form action="" className="space-y-4 p-5 rounded-md shadow-2xl h-90">
            <h1 className="font-semibold text-2xl">Contact US</h1>
            <div>
                <label htmlFor="name">Name</label>
                <br />
                <input type="text" placeholder="Enter your name"
                className="border w-80 p-1" />
            </div>
             <div>
                <label htmlFor="email">Email</label>
                <br />
                <input type="email" placeholder="Enter your email"
                className="border w-80 p-1 " />
            </div>
             <div>
                <label htmlFor="message">Message</label>
                <br />
                <textarea name="message" id="" className="border w-80 p-1" color="4"></textarea>
            </div>
            <button className="text=white bg-blue-500 px-2 py-1 rounded-md mb-4">Submit</button>
        </form>

    </div>




      {/* <div className="flex justify-center items-center">
        <h1>Contact Us</h1>

        <form action="">
          <div className="space-y-2">
            <div>
              <span>Name</span>
              <br />
              <input
                className="border w-60 rounded"
                type="text"
                placeholder="Enter Your Name"
              />
            </div>
            <div>
              <span>Email</span>
              <br />
              <input
                className="border w-60 rounded"
                type="text"
                placeholder="Enter Your Name"
              />
            </div>
            <div>
              <span>Message</span>
              <br />
              <textarea
                rows={3}
                cols={3}
                className="border rounded w-60 "
                name="message"
                id=""
                placeholder="Type your message"
              ></textarea>
            </div>
            <button className="bg-blue-600 text-white p-2 rounded-md">
              Sumbit
            </button>
          </div>
        </form>
      </div> */}

      {/* <div class="min-h-screen flex items-center justify-center bg-gray-50">

  <div class="bg-white p-8 rounded-lg shadow-sm w-full max-w-lg">
    
    <h1 class="text-2xl font-semibold mb-6">Contact Us</h1>

    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Name</label>
      <input
        type="text"
        placeholder="Enter your name"
        class="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Email</label>
      <input
        type="email"
        placeholder="Email address"
        class="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div class="mb-6">
      <label class="block text-sm font-medium mb-1">Message</label>
      <textarea
        rows="4"
        placeholder="Type your message"
        class="w-full border border-gray-300 rounded-md px-3 py-2 outline-none resize-none focus:ring-2 focus:ring-blue-400"
      ></textarea>
    </div>

    <button class="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition">
      Submit
    </button>

  </div>

</div> */}

    </>
  );
}

export default Contact;
