import React from 'react'

const TrailerModal = ({ show, videoKey, onClose }) => {
  if (!show) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <iframe
          width="100%" height="100%"
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="Trailer"
          frameBorder="0"
          allowFullScreen
        />
        <button onClick={onClose} className="modal-close">Close</button>
      </div>
    </div>
  )
}

export default TrailerModal
