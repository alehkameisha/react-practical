import React, { createElement } from 'react';

class Counter extends React.Component {

    state = {
        count: +this.props.initValue
    }



    render() {
        const {initValue} = this.props;

        return createElement('div', {}, 
            createElement('h1', {}, this.state.count),
            createElement('button', {
                onClick: () => {
                    this.setState(prevState => ({
                        count: prevState.count + 1
                    }))
                }
            }, '+'),
            createElement('button', {
                onClick: () => {
                    this.setState(prevState => ({
                        count: prevState.count - 1
                    }))
                }
            }, '-')
        )
    }
}

export default Counter;