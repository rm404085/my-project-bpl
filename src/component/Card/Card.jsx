

const Card = () => {
    return (
        <div>
            <div className="card absolute left-60 bg-neutral w-[700px] shadow-2xl z-10 bg-gradient-to-r from-orange-600 to-blue-500 ... text-neutral-content border border-s-violet-700 m-6 w-96">
  <div className="card-body items-center text-center">
    <h2 className="card-title">Subscribe to our Newsletter</h2>
    <p>Get the latest updates and news right in your inbox</p>
    <div className="card-actions justify-end">
    <input
    
  type="text"
  placeholder="Type here"
  className="input input-bordered
 bg-gradient-to-r from-orange-600 to-blue-500 ... input-primary w-full max-w-xs" />
      <button className="btn btn-ghost bg-blue-500">Subscribe</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Card;