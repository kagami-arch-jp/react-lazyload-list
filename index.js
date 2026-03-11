export function Wrapper({children, rootMargin='500px'}) {
  const divRef=React.useRef(null)
  const [height, set_height]=React.useState(-1)
  const [show, set_show]=React.useState(true)
  return <ExposeComponent
    rootMargin={rootMargin}
    onVisibleChange={isShow=>{
      if(!divRef.current) return;
      if(!isShow) {
        set_height(divRef.current.offsetHeight)
      }
      set_show(isShow)
    }}
    onContentChange={_=>{
      if(show) {
        set_height(divRef.current.offsetHeight)
      }
    }}
    style={(show || height<0)? null: {width: 1, height}}
    children={show? children: null}
    bindElementRef={div=>{
      divRef.current=div
    }}
  />
}
export function ExposeComponent({onVisibleChange, onContentChange, bindElementRef, style, rootMargin='1500px', children=null}) {
  const elementRef=React.useRef(null)
  React.useEffect(() => {
    if (!elementRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onVisibleChange(entry.isIntersecting)
      },
      {
        root: elementRef.current.parentNode,
        threshold: 0,
        rootMargin,
      }
    );
    observer.observe(elementRef.current);

    const mobserver = new MutationObserver(
      function mutationCallback(mutationsList, observer) {
        for (const mutation of mutationsList) {
          if (mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0) {
            onContentChange?.()
          }
        }
      }
    );
    mobserver.observe(elementRef.current, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
        mobserver.unobserve(elementRef.current)
      }
    };

  }, []);
  return <div ref={div=>{
    elementRef.current=div
    if(bindElementRef) bindElementRef(div)
  }} style={children?
    null:
    (style || {width: 1, height: 1, marginTop: -1, marginRight: -1})
  }>{children}</div>
}
export function useLazyLoad({initCount=8, stepCount=3, initDataLength, rootMargin='1500px'}) {
  const [state, set_state]=React.useState({
    showAll: false,
    showCount: initCount,
    initDataLength,
  })

  return [
    state.showCount,
    state.showAll? null: <ExposeComponent
      key={state.showCount+'/'+state.initDataLength}
      rootMargin={rootMargin}
      onVisibleChange={isShow=>{
        if(!isShow) return;
        state.showCount+=stepCount
        if(state.showCount>=state.initDataLength) {
          state.showAll=true
        }
        set_state({...state})
      }}
    />,
  ]
}
export function LazyList(props) {
  const {className, items, bindScrollToBottomFunc, beginFromBottom=true}=props
  const [showCount, LazyLoadComponent]=useLazyLoad({
    initDataLength: items.length,
  })
  const ref=React.useRef(null)

  function scrollToBottom() {
    ref.current.scrollTo(0, 9e9)
  }

  React.useEffect(_=>{
    if(beginFromBottom) {
      scrollToBottom()
    }
    if(bindScrollToBottomFunc) {
      bindScrollToBottomFunc(scrollToBottom)
    }
  }, [])

  return <div ref={ref} className={className}>
    {beginFromBottom? LazyLoadComponent: null}
    {
      items.length?
        items.map((item, i)=>
          (
            beginFromBottom?
              i+showCount>=items.length:
              i<=showCount
          )? <Wrapper key={i}>{item}</Wrapper>: null
        ):
        null
    }
    {beginFromBottom? null: LazyLoadComponent}
  </div>
}
