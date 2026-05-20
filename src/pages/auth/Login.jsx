    import React, { useState } from "react";
    import { useNavigate } from "react-router-dom";
    import axios from "axios";
    // Import icon yang kamu gunakan di bawah
    import { BsFillExclamationDiamondFill } from "react-icons/bs";
    import { ImSpinner2 } from "react-icons/im";

    export default function Login() {
        const navigate = useNavigate();
        const [loading, setLoading] = useState(false);
        const [error, setError] = useState(""); // Ubah default ke string kosong
        const [dataForm, setDataForm] = useState({
            email: "",
            password: "",
        });

        const handleChange = (evt) => {
            const { name, value } = evt.target;
            setDataForm({
                ...dataForm,
                [name]: value,
            });
        };

        const handleSubmit = async (e) => {
            e.preventDefault();
            setLoading(true);
            setError(""); // Reset error setiap kali submit

            axios
                .post("https://dummyjson.com/user/login", {
                    username: dataForm.email, // API DummyJSON minta username
                    password: dataForm.password,
                })
                .then((response) => {
                    if (response.status !== 200) {
                        setError(response.data.message);
                        return;
                    }
                    // Jika sukses, pindah ke dashboard
                    navigate("/");
                })
                .catch((err) => {
                    if (err.response) {
                        setError(err.response.data.message || "Login gagal, cek kembali data kamu.");
                    } else {
                        setError(err.message || "Terjadi kesalahan jaringan.");
                    }
                })
                .finally(() => {
                    setLoading(false);
                });
        };

        /* Tampilan status error & loading */
        const errorInfo = error ? (
            <div className="bg-red-200 mb-5 p-5 text-sm font-light text-gray-600 rounded flex items-center">
                <BsFillExclamationDiamondFill className="text-red-600 me-2 text-lg" />
                {error}
            </div>
        ) : null;

        const loadingInfo = loading ? (
            <div className="bg-gray-200 mb-5 p-5 text-sm rounded flex items-center text-gray-600">
                <ImSpinner2 className="me-2 animate-spin" />
                Mohon Tunggu...
            </div>
        ) : null;

        return (
            <div>
                <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
                    Welcome Back 👋
                </h2>

                {/* 1. TAMPILKAN INFO ERROR & LOADING DI SINI */}
                {errorInfo}
                {loadingInfo}

                {/* 2. SAMBUNGKAN ONSUBMIT KE FORM */}
                <form onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Username / Email
                        </label>
                        <input
                            type="text"
                            name="email" // 3. SAMBUNGKAN NAME
                            value={dataForm.email} // 4. SAMBUNGKAN VALUE
                            onChange={handleChange} // 5. SAMBUNGKAN ONCHANGE
                            className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password" // 3. SAMBUNGKAN NAME
                            value={dataForm.password} // 4. SAMBUNGKAN VALUE
                            onChange={handleChange} // 5. SAMBUNGKAN ONCHANGE
                            className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 outline-none"
                            placeholder="********"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading} // Tombol mati kalau lagi loading
                        className={`w-full text-white font-semibold py-2 px-4 rounded-lg transition duration-300 ${
                            loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
                        }`}
                    >
                        {loading ? "Processing..." : "Login"}
                    </button>
                </form>
            </div>
        );
    }