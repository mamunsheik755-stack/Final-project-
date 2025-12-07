export const Footer = () => (
  <footer className="bg-black text-white mt-20 py-12">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-10">

      {/* Exclusive */}
      <div>
        <h3 className="text-xl font-bold mb-3">Exclusive</h3>
        <p className="opacity-80">Get 10% off your first order</p>

        <input
          type="email"
          placeholder="Enter your email"
          className="mt-4 p-2 rounded text-black w-full"
        />
      </div>

      {/* Support */}
      <div>
        <h3 className="font-bold mb-4">Support</h3>
        <p>11 Bijoy sarani, Dhaka</p>
        <p>exclusive@gmail.com</p>
        <p>+88015-88888-9999</p>
      </div>

      {/* Account */}
      <div>
        <h3 className="font-bold mb-4">Account</h3>
        <p>My Account</p>
        <p>Login / Register</p>
        <p>Cart</p>
        <p>Wishlist</p>
        <p>Shop</p>
      </div>

      {/* Quick Link */}
      <div>
        <h3 className="font-bold mb-4">Quick Link</h3>
        <p>Privacy Policy</p>
        <p>Terms Of Use</p>
        <p>FAQ</p>
        <p>Contact</p>
      </div>

      {/* Download App */}
      <div>
        <h3 className="font-bold mb-4">Download App</h3>
        <p className="opacity-70 mb-3">Save $3 with App New User Only</p>

        {/* QR + App Links */}
        <div className="flex gap-3 items-start">

          {/* QR Code */}
          <img
            src="/images/Qr Code.png"
            alt="QR"
            className="w-20 h-20 object-contain"
          />

          {/* App Icons */}
          <div className="flex flex-col gap-2">
            <img src="/images/GooglePlay.png" className="w-28" alt="Google Play" />
            <img src="/images/AppStore.png" className="w-28" alt="App Store" />
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex gap-5 text-xl mt-6">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-twitter"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-linkedin"></i>
        </div>
      </div>
    </div>

    {/* Bottom Line */}
    <div className="text-center text-gray-400 mt-10 border-t border-gray-700 pt-4">
      © Copyright Rimel 2022. All rights reserved
    </div>
  </footer>
);

export default Footer;
