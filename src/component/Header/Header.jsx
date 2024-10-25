import logo from '../../assets/image/logo.png'

const Header = ({userMoney}) => {
    return (
        <div className='flex justify-between m-8'>
            <div>
                <img className='w-10' src={logo} alt="" />
            </div>
            <div className='flex md:gap-7 gap-3  text-center justify-center items-center'>
                <p className='text-gray-600 text-sm'>Home</p>
                <p className='text-gray-600 text-sm'>Fixture</p>
                <p className='text-gray-600 text-sm'>Teams</p>
                <p className='text-gray-600 text-sm'>Schedules</p>
                <button className=' btn bg-white border border-b-slate-300 rounded-xl'>{userMoney} Coin 
                <i className="fa-solid fa-coins text-orange-400"></i>
                    
                </button>
            </div>
            
        </div>
    );
};

export default Header;