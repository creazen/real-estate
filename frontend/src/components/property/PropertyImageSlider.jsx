import { useEffect, useRef, useState } from 'react'
import './PropertyImageSlider.css'


function getImageUrl(image) {
  if (!image) {
    return ''
  }

  if (
      image.startsWith('http://') ||
      image.startsWith('https://')
    ) {
      return image
    }

    if (image.startsWith('/')) {
      return image
    }

    return `/${image}`
  }

function PropertyImageSlider({
  images = [],
  alt = 'Property image',
}) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const touchStartX = useRef(null)
  const touchEndX = useRef(null)

  const mouseStartX = useRef(null)
  const isDragging = useRef(false)

  const imageCount = images.length

  
  useEffect(() => {
    function handleKeyDown(event) {
      if (imageCount <= 1) {
        return
      }

      if (event.key === 'ArrowRight') {
        setCurrentIndex((previous) =>
          previous === imageCount - 1
            ? 0
            : previous + 1
        )
      }

      if (event.key === 'ArrowLeft') {
        setCurrentIndex((previous) =>
          previous === 0
            ? imageCount - 1
            : previous - 1
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [imageCount])

  function showNextImage() {
    setCurrentIndex((previous) =>
      previous === imageCount - 1
        ? 0
        : previous + 1
    )
  }

  function showPreviousImage() {
    setCurrentIndex((previous) =>
      previous === 0
        ? imageCount - 1
        : previous - 1
    )
  }

  function handleTouchStart(event) {
    touchStartX.current =
      event.touches[0].clientX
  }

  function handleTouchMove(event) {
    touchEndX.current =
      event.touches[0].clientX
  }

  function handleTouchEnd() {
    if (
      touchStartX.current === null ||
      touchEndX.current === null
    ) {
      return
    }

    const distance =
      touchStartX.current -
      touchEndX.current

    const minimumSwipeDistance = 50

    if (
      Math.abs(distance) >=
      minimumSwipeDistance
    ) {
      if (distance > 0) {
        showNextImage()
      } else {
        showPreviousImage()
      }
    }

    touchStartX.current = null
    touchEndX.current = null
  }

  function handleMouseDown(event) {
    mouseStartX.current = event.clientX
    isDragging.current = true
  }

  function handleMouseUp(event) {
    if (
      !isDragging.current ||
      mouseStartX.current === null
    ) {
      return
    }

    const distance =
      mouseStartX.current -
      event.clientX

    const minimumDragDistance = 50

    if (
      Math.abs(distance) >=
      minimumDragDistance
    ) {
      if (distance > 0) {
        showNextImage()
      } else {
        showPreviousImage()
      }
    }

    mouseStartX.current = null
    isDragging.current = false
  }

  function handleMouseLeave() {
    mouseStartX.current = null
    isDragging.current = false
  }

  if (imageCount === 0) {
    return (
      <div className="property-image-slider">
        <div className="property-image-slider-empty">
          No Image Available
        </div>
      </div>
    )
  }

  const currentImage = images[currentIndex]

  return (
    <div className="property-image-slider">

      <div
        className="property-image-slider-main"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >

        <img
          src={getImageUrl(currentImage.image)}
          alt={alt}
          draggable="false"
        />
        {imageCount > 1 && (
          <>
            <button
              type="button"
              className="property-image-slider-arrow property-image-slider-arrow-left"
              onClick={showPreviousImage}
              aria-label="Previous image"
            >
              ←
            </button>

            <button
              type="button"
              className="property-image-slider-arrow property-image-slider-arrow-right"
              onClick={showNextImage}
              aria-label="Next image"
            >
              →
            </button>

            <div className="property-image-slider-counter">
              {currentIndex + 1} / {imageCount}
            </div>
          </>
        )}

      </div>

      {imageCount > 1 && (
        <div className="property-image-slider-thumbnails">

          {images.map((image, index) => (
            <button
              type="button"
              key={image.id}
              className={
                `property-image-slider-thumbnail ${
                  index === currentIndex
                    ? 'active'
                    : ''
                }`
              }
              onClick={() =>
                setCurrentIndex(index)
              }
              aria-label={`Show image ${index + 1}`}
            >
              <img
                src={getImageUrl(image.image)}
                alt={`${alt} ${index + 1}`}
                draggable="false"
              />
            </button>
          ))}

        </div>
      )}

    </div>
  )
}

export default PropertyImageSlider