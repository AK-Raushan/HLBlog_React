import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

type Props = {
  children: React.ReactNode;
};

const UserLayout: React.FC<Props> = ({ children }) => {
    return (
        <div className="flex flex-1 flex-col">
            <Navbar />
            <main className="flex-1 p-4">
                {children}
            </main>
            <Footer />
        </div>
    )
}

export default UserLayout;
