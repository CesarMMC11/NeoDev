import React from 'react';
import TeamTitle from '../src/components/title';
import CommentCards from '../src/components/commentCards';
import Header from '../src/components/Header';
import Footer from '../src/components/footer';
import Servicios from '../src/components/servicios';
import Cards from '../src/components/cards';
import Comments from '../src/components/comentarios'

const NeoDev = () => {
    return (
        <>
            <div className="home">
                <Header/>
                <TeamTitle />
                <Cards/>
                <Servicios/>
                <Comments/>
                <CommentCards />
                <Footer/>
            </div>
        </>
    )
}

export default NeoDev;