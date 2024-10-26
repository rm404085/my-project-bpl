
import footer from '../../assets/image/logo-footer.png'

const Footer = () => {
    return (
        <div className="relative top-32 -z-30  bg-neutral ">
          <div className='flex  items-center justify-center'>
                <img className='mt-32' src={footer} alt="" />
              </div>
            <footer className="footer   text-neutral-content p-10">
              
  <nav>
   <h2>About Us</h2>
   <p className="w-[290px] text-xs text-gray-500" >We are a passionate team dedicated to providing the best services to our customers.</p>
  </nav>
  <nav>
    <h6 className="footer-title">Quick Link</h6>
    <a className="link link-hover">Home</a>
    <a className="link link-hover">Service</a>
    <a className="link link-hover">About</a>
    <a className="link link-hover">Contact</a>
  </nav>
  <nav>
    <h6 className="footer-title">Subscribe</h6>
    <p className="text-xs text-gray-400">Subscribe to our newsletter for the latest updates.</p>
    <div>
    <input type="text" placeholder="Enter Your Email" className="input input-bordered w-full max-w-xs"  />
    <button className="btn mt-3 bg-orange-800">Subscribe</button>
    </div>
   
  </nav>
</footer>
        </div>
    );
};

export default Footer;