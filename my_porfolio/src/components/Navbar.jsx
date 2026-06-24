import React from 'react'
import styles from './Navbar.module.css'

const Navbar = () => {
  return (
    <div>
      <nav>
        <div className={styles.profile}>
          <img className={styles.profilePic} src="" alt="" />
          <p className={styles.Name}>Sandip Shrestha</p>
          <ul className = {styles.SocialMedia}>\
            <li><a href=""><img src="" alt="facebook" /></a></li>
            <li><a href=""><img src="" alt="instagram" /></a></li>
            <li><a href=""><img src="" alt="github" /></a></li>
            <li><a href=""><img src="" alt="linked_in" /></a></li>
          </ul>
        </div>
        <ul className={styles.Navigation}>
            <li>Home</li>
            <li>About</li>
            <li>Skills</li>
            <li>Certificates</li>
            <li>Projects</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
