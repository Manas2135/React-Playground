
import { useState } from "react";
import './Box.css';

function Box() {
    return (
        <>
            <div className="box">

                <div><Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist /></div>
                <div><Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist /></div>
                <div><Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist /></div>
                <div><Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist /></div>
                <div><Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist />
                    <Boxlist /></div>
            </div>
        </>
    )
}

export default Box;