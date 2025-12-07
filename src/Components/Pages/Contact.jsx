export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <h1 className="text-2xl font-bold mb-6">Contact</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Call Us */}
        <div className="border p-6 rounded-lg">
          <h2 className="font-bold text-lg">Call To Us</h2>
          <p className="mt-2 opacity-80">
            We are available 24/7, 7 days a week.
          </p>
          <p className="mt-2 font-semibold">Phone: +880123456789</p>

          <hr className="my-4" />

          <h2 className="font-bold text-lg">Write To Us</h2>
          <p className="mt-2 opacity-80">
            Fill out our form and we will contact you within 24 hours.
          </p>
        </div>

        {/* Form */}
        <div className="md:col-span-2 border p-6 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input type="text" placeholder="Your Name" className="p-3 border rounded" />
            <input type="email" placeholder="Your Email" className="p-3 border rounded" />
            <input type="text" placeholder="Your Phone" className="p-3 border rounded" />
          </div>

          <textarea
            placeholder="Your Message"
            className="w-full h-40 p-3 border rounded mt-4"
          ></textarea>

          <button className="bg-red-500 text-white px-6 py-2 rounded mt-4">
            Send Message
          </button>
        </div>

      </div>
    </div>
  );
}
