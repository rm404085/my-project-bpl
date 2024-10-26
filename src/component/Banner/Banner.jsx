import bannerLogo from '../../assets/image/banner-main.png';
import './Banner.css';

const Banner = ({ handleUserMoney, handleShowToast }) => {
  return (
    <div className='m-8'>
      <div className='bg-gradient-to-r from-green-600 via-black to-orange-700 rounded-xl banner'>
        <div className='flex justify-center items-center flex-col'>
          <img className='w-40 p-2' src={bannerLogo} alt="" />
          <h2 className='p-3 text-2xl text-white font-bold'>
            Assemble Your Ultimate Dream 11 Cricket Team
          </h2>
          <p className='text-gray-500 p-2'>Beyond Boundaries Beyond Limits</p>
          <button
            onClick={() => {
              handleUserMoney(50000000);
              handleShowToast();
            }}
            className='btn m-8 bg-green-600'
          >
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
