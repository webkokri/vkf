import raid from '../assets/photos/raid.jpg'
import tackle from '../assets/photos/tackle.jpg'
import dust from '../assets/photos/dust.jpg'
import jersey from '../assets/photos/jersey.jpg'
import hold from '../assets/photos/hold.jpg'
import arena from '../assets/photos/arena.jpg'
import lunge from '../assets/photos/lunge.jpg'
import kabaddibw from '../assets/photos/kabaddibw.jpg'

// position keeps the action in view when a photo is cropped.
export const photos = {
  raid: { src: raid, alt: 'A raider faces four stoppers while a village crowd watches', position: '50% 60%' },
  tackle: { src: tackle, alt: 'A stopper locks both arms around a raider at the waist', position: '55% 60%' },
  dust: { src: dust, alt: 'A raider breaks from a stopper’s hold in a cloud of dust', position: '52% 50%' },
  jersey: { src: jersey, alt: 'A team spreads out across the court around a raider', position: '40% 70%', gray: true },
  hold: { src: hold, alt: 'Two players go down in a tackle by a packed sideline', position: '72% 72%' },
  arena: { src: arena, alt: 'An indoor arena with a kabaddi mat laid out', position: '50% 80%', gray: true },
  lunge: { src: lunge, alt: 'A raider in a dark kit stretches for a touch', position: '60% 38%' },
  kabaddibw: { src: kabaddibw, alt: 'Kabaddi players square up on a grass court in front of a packed crowd', position: '50% 50%' },
}

export const gallery = [
  { photo: photos.tackle, title: 'Held at the waist', kind: 'Stops' },
  { photo: photos.dust, title: 'Breaking the hold', kind: 'Raids' },
  { photo: photos.raid, title: 'One raider, four stoppers', kind: 'Raids' },
  { photo: photos.hold, title: 'Down on the sideline', kind: 'Stops' },
  { photo: photos.lunge, title: 'Reaching for the touch', kind: 'Raids' },
  { photo: photos.jersey, title: 'Waiting for the raid', kind: 'Raids' },
]

// embedUrl: a player address such as https://www.youtube.com/embed/VIDEO_ID
export const videos = [
  { title: 'Best stops of the month', photo: photos.tackle, embedUrl: null },
  { title: 'Longest raids of the season', photo: photos.dust, embedUrl: null },
  { title: 'Winter Kabaddi Cup highlights', photo: photos.hold, embedUrl: null },
]
