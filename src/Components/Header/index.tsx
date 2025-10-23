import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArchway, faCartShopping, faUser } from '@fortawesome/free-solid-svg-icons';
import Search from '../../ComponentLibrary/Search';
const Header = () => {
    return (
        <div>
            <div className="m-5 
            flex flex-row rounded-[30px]
            justify-between items-center
            bg-[#f0f0f0] p-4 px-8
            ">
                <div>
                    <FontAwesomeIcon icon={faArchway} color='red' size='xl' />
                </div>
                <div>
                    <Search 
                        placeholder={'Search'}
                    />
                </div>
                <div className="flex flex-row">
                    <FontAwesomeIcon className='mx-3' icon={faUser} color='red' size='xl' />
                    <FontAwesomeIcon className='mx-3' icon={faCartShopping} color='red' size='xl' />
                </div>
            </div>
        </div>
    );
}
export default Header;