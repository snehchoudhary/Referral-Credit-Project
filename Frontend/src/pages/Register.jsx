import React, {useState, useEffect} from 'react';
import API from '../api/api';
import useAuthStore from '../stores/useAuthStore';
import {useNavigate, useLocation} from 'react-router-dom';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [referral, setReferral] = useState('');

    const setAuth = useAuthStore(state => state.setAuth);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const r = params.get('r');
        if (r) setReferral(r);
    }, [location]);

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/register', {
                name, email, password, referralCode: referral
            });
            setAuth(res.data.token, res.data.user);
            navigate('/dashboard');
        } catch(err) {
            alert(err.response?.data?.message || "Error");
        }
    };

    // === Shared Inline Styles ===
    const container = {
        maxWidth: '420px',
        margin: '60px auto',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        backgroundColor: '#ffffff',
        fontFamily: 'Arial, sans-serif'
    };

    const heading = {
        fontSize: '28px',
        fontWeight: 'bold',
        marginBottom: '20px',
        textAlign: 'center'
    };

    const inputStyle = {
        width: '100%',
        padding: '12px',
        margin: '10px 0',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '15px',
        outline: 'none',
        transition: '0.3s'
    };

    const buttonStyle = {
        width: '100%',
        padding: '12px',
        marginTop: '10px',
        backgroundColor: '#1e293b',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        transition: '0.3s'
    };

    const buttonHover = {
        backgroundColor: '#0f172a'
    };

    return (
        <div style={container}>
            <h2 style={heading}>Register</h2>

            <form onSubmit={submit}>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Name"
                    style={inputStyle}
                />

                <input
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email"
                    style={inputStyle}
                />

                <input
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Password"
                    type="password"
                    style={inputStyle}
                />

                <input
                    value={referral}
                    onChange={e => setReferral(e.target.value)}
                    placeholder='Referral code (optional)'
                    style={inputStyle}
                />

                <button
                    style={buttonStyle}
                    onMouseOver={(e) => e.target.style.backgroundColor = buttonHover.backgroundColor}
                    onMouseOut={(e) => e.target.style.backgroundColor = buttonStyle.backgroundColor}
                >
                    Register
                </button>
            </form>
        </div>
    );
}
