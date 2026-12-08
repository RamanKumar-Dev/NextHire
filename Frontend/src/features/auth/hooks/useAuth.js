import {useContext} from 'react'
import {AuthContext} from '../auth.context'
import {register, login, logout, getUser} from '../services/auth.api'

export const useAuth = () => {
    const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context

    const handleLogin = async (email, password) => {
        setLoading(true);
        try {
            const userData = await login({email, password})
            setUser(userData.user)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({username, email, password}) => {
        setLoading(true)
        try {
            const userData = await register({username, email, password})
            setUser(userData.user)
        } catch (error) {
            console.error(error)
            throw error
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const fetchUser = async () => {
        setLoading(true)
        try {
            const userData = await getUser()
            setUser(userData)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return {user, loading, handleLogin, handleRegister, handleLogout, fetchUser}
}
