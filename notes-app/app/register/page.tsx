'use client';

import Link from "next/link"
import { Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react"
import { registerUser } from "../actions/auth"
import { useState } from "react";

export default function RegisterPage() {

    const [showPassword, setShowPassword] = useState(false)

    return (

        <div className="flex min-h-screen items-center justify-center bg-[#efebe9] px-5 py-8">
            <form action={registerUser}
                className="w-full max-w-[460px] rounded-[20px] border border-[#e6d3c1] bg-[#fffaf5] p-8 shadow-lg sm:p-11">

                <div className="flex flex-col items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-5">

                        <h1 className="text-xl font-bold text-[#734d3b]">Start your journey!</h1>
                        <h1 className="font-semibold text-sm text-[#996851]">Set goals. Make progress.</h1>

                        <div className="flex flex-col gap-2">
                            <label className="flex items-center gap-2 relative">
                                <Mail size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Email Address"
                                    className="w-full rounded-lg border py-3 pl-10 pr-12"
                                />
                            </label>
                        </div>


                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 relative">

                                <Lock size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Password"
                                    required
                                    className="w-full rounded-lg border py-3 pl-10 pr-12"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="flex flex-row gap-2 w-full border py-3 pl-10 pr-12 cursor-pointer hover:bg-[#b08772] items-center justify-center px-4 text-2sm text-white bg-[#9c745f] rounded-full">
                            Create Account
                            <ArrowRight size={18} />
                        </button>

                        <div className="flex items-center gap-4 w-full">
                            <div className="flex-1 border-t border-[#BDBDBD]"></div>

                            <span className="text-sm text-gray-500">OR</span>

                            <div className="flex-1 border-t border-[#BDBDBD]"></div>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-[#996851]">Have an account?</span>
                            <span className="font-bold text-xl text-[#7CA39F]">
                                <Link href="/login">Log in</Link>
                            </span>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}