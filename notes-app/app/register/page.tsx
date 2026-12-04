'use client';

import Link from "next/link"
import { registerUser } from "../actions/auth"

export default function RegisterPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#efebe9] px-5 py-8">
            <form action={registerUser}
                className="w-full max-w-[460px] rounded-[20px] border border-[#e6d3c1] bg-[#fffaf5] p-8 shadow-lg sm:p-11">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-xl font-bold">Start your journey!</h1>
                    <h1>Set goals. Make progress.</h1>
                    <div>
                        <label className="border">
                            Email
                            <input type="email" name="email" required
                                placeholder="matti.meikalainen@gmail.com" />
                        </label>
                    </div>
                    <div>
                        <label className="border">
                            Password
                            <input type="password" name="password" required />
                        </label>
                    </div>
                    <button type="submit" className="cursor-pointer hover:bg-[#b08772] items-center justify-center px-4 py-1 mb-4 text-2sm text-white bg-[#9c745f] rounded-xl">
                        Create account
                    </button>
                    <div>Already account? <Link href="/login">Log in</Link></div>
                </div>
            </form>
        </div>
    )
}