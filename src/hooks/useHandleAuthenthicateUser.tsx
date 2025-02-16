import { useMemo } from 'react';

//cookies
import Cookies from 'universal-cookie';


const useHandleAuthenthicateUser = () => {
    const isAutenthicated = useMemo(() => { 
        const cookies = new Cookies()

        return Boolean(cookies.get('fe_token'));
    },[])
    
    return isAutenthicated
}

export default useHandleAuthenthicateUser;
