import {createContext, useEffect, useRef, useState} from "react";
import {getUser} from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const hasFetchedUser = useRef(false);

    useEffect(() => {
        if (hasFetchedUser.current) return;
        hasFetchedUser.current = true;

        const fetchUser = async () => {
            try {
                const userData = await getUser();
                setUser(userData?.user ?? null);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    return (
        <AuthContext.Provider value={{user, setUser, loading, setLoading}}>
            {children}
        </AuthContext.Provider>
    );
}