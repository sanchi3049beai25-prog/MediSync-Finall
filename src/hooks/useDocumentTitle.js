import { useEffect } from 'react'

/**
 * useDocumentTitle
 * A small reusable custom hook that demonstrates:
 *  - useEffect (runs a side effect after render)
 *  - direct DOM manipulation (document.title is part of the browser DOM,
 *    not something React controls for us)
 *
 * Every page calls this with its own title, so the browser tab always
 * reflects the page the user is on.
 */
function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    // cleanup: restore the previous title if this component unmounts
    return () => {
      document.title = previousTitle
    }
  }, [title])
}

export default useDocumentTitle
