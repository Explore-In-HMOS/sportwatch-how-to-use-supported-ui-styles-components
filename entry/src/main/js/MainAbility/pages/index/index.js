export default {
    data: {
        crownValue: 50,
        lineData: [
            {
                strokeColor: '#FF05ECB6',
                fillColor: '#FF64F309',
                data: [20, 45, 30, 60, 50],
                gradient: false
            }
        ],
        lineOps: {
            xAxis: {
                min: 0,
                max: 4,
                display: false
            },
            yAxis: {
                min: 0,
                max: 100,
                display: false
            },
            series: {
                lineStyle: {
                    width: '4px',
                    smooth: true
                },
                headPoint: {
                    shape: 'circle',
                    size: 8,
                    strokeWidth: 2,
                    fillColor: '#FF64F309',
                    strokeColor: '#FFFFFFFF',
                    display: true
                },
                loop: {
                    margin: 2,
                    gradient: false
                }
            }
        }
    },

    onShow() {
        setMonitorForCrownEvents((event) => {
            this.handleCrownEvent(event);
        });
    },

    onHide() {
        clearMonitorForCrownEvents();
    },

    onDestroy() {
        clearMonitorForCrownEvents();
    },

    handleCrownEvent(event) {
        let delta = 0;
        if (typeof event === 'number') {
            delta = event;
        } else if (event && typeof event.rotation === 'number') {
            delta = event.rotation;
        }

        if (delta === 0) {
            return;
        }

        let next = this.crownValue + delta;
        if (next < 0) {
            next = 0;
        }
        if (next > 100) {
            next = 100;
        }

        this.crownValue = Math.round(next);
        this.updateChart();
    },

    updateChart() {
        this.lineData = [
            {
                strokeColor: '#FF05ECB6',
                fillColor: '#FF64F309',
                data: [20, 45, 30, 60, this.crownValue],
                gradient: false
            }
        ];
    }
};
