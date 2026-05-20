import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-4">
            <PageHeader />

            <div className="mt-20">
                {/* Status Code */}
                <h1 className="text-9xl font-bold text-red-600">404</h1>

                {/* Pesan Utama */}
                <h2 className="text-2xl md:text-3xl font-semibold mt-4 text-gray-800">
                    Halaman Tidak Ditemukan
                </h2>

                {/* Deskripsi Singkat */}
                <p className="text-gray-500 mt-2 max-w-sm mx-auto">
                    Ups! Sepertinya link yang Anda tuju sudah rusak atau tidak tersedia.
                </p>

                {/* Tombol Simpel */}
                <div className="mt-8">
                    <a
                        href="/"
                        className="inline-block px-6 py-2 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-colors"
                    >
                        Balik ke Beranda
                    </a>
                </div>
            </div>
        </div>
    );
}