
// ✅ أولاً: تعريف InlineCelebrationSystem في أعلى الملف
class InlineCelebrationSystem {
    show(type, element) {
        if (!element) return;

        const emoji =
            type === 'views' ? '🎉' :
                type === 'likes' ? '❤️' :
                    type === 'shares' ? '🔁' : '💬';

        const span = document.createElement('span');
        span.textContent = emoji;
        span.style.position = 'absolute';
        span.style.fontSize = '2rem';
        span.style.animation = 'floatUp 1s ease-out';
        span.style.pointerEvents = 'none';
        span.style.left = '50%';
        span.style.top = '50%';
        span.style.transform = 'translate(-50%, -50%)';
        span.style.zIndex = '9999';

        element.style.position = 'relative';
        element.appendChild(span);

        setTimeout(() => span.remove(), 1000);
    }
}


// تهيئة جميع المتغيرات والأنظمة
        window.chartInstances = {};
        
        // نظام الإشعارات
        class NotificationSystem {
            constructor() {
                this.container = document.getElementById('notificationContainer');
                this.notifications = [];
            }

            show(message, type = 'success', duration = 5000) {
                const notification = document.createElement('div');
                notification.className = `notification ${type}`;
                
                const icon = this.getIcon(type);
                
                notification.innerHTML = `
                    <div class="notification-icon">${icon}</div>
                    <div class="notification-content">
                        <div class="notification-title">${this.getTitle(type)}</div>
                        <div class="notification-message">${message}</div>
                    </div>
                    <button class="notification-close">&times;</button>
                `;

                this.container.appendChild(notification);
                this.notifications.push(notification);

                // إضافة أنيميشن للظهور
                setTimeout(() => {
                    notification.classList.add('show');
                }, 10);

                // إغلاق تلقائي بعد المدة المحددة
                const timeout = setTimeout(() => {
                    this.close(notification);
                }, duration);

                // إغلاق يدوي
                const closeBtn = notification.querySelector('.notification-close');
                closeBtn.addEventListener('click', () => {
                    clearTimeout(timeout);
                    this.close(notification);
                });

                return notification;
            }

            close(notification) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                    this.notifications = this.notifications.filter(n => n !== notification);
                }, 300);
            }

            getIcon(type) {
                const icons = {
                    success: '<i class="fas fa-check-circle"></i>',
                    error: '<i class="fas fa-exclamation-circle"></i>',
                    warning: '<i class="fas fa-exclamation-triangle"></i>',
                    info: '<i class="fas fa-info-circle"></i>'
                };
                return icons[type] || icons.info;
            }

            getTitle(type) {
                const titles = {
                    success: 'نجاح',
                    error: 'خطأ',
                    warning: 'تحذير',
                    info: 'معلومة'
                };
                return titles[type] || titles.info;
            }
        }

        // نظام التحميل
        class LoadingSystem {
            constructor() {
                this.overlay = document.getElementById('loadingOverlay');
                this.text = document.getElementById('loadingText');
            }

            show(message = 'جاري تحميل البيانات...') {
                this.text.textContent = message;
                this.overlay.classList.add('active');
            }

            hide() {
                this.overlay.classList.remove('active');
            }
        }

        // مخطط التفاعل الأسبوعي - تصميم أبيض
        function initChart() {
            const ctx = document.getElementById('engagementChart');
            if (!ctx) return null;
            
            if (window.chartInstances.engagementChart) {
                window.chartInstances.engagementChart.destroy();
            }
            
            const context = ctx.getContext('2d');
            
            // تدرجات ألوان بيضاء/رمادية
            const gradient1 = context.createLinearGradient(0, 0, 0, 400);
            gradient1.addColorStop(0, 'rgba(67, 97, 238, 0.3)');
            gradient1.addColorStop(1, 'rgba(67, 97, 238, 0.05)');
            
            const gradient2 = context.createLinearGradient(0, 0, 0, 400);
            gradient2.addColorStop(0, 'rgba(58, 134, 255, 0.3)');
            gradient2.addColorStop(1, 'rgba(58, 134, 255, 0.05)');
            
            const gradient3 = context.createLinearGradient(0, 0, 0, 400);
            gradient3.addColorStop(0, 'rgba(255, 107, 107, 0.3)');
            gradient3.addColorStop(1, 'rgba(255, 107, 107, 0.05)');

            const data = {
                labels: ['الأسبوع ١', 'الأسبوع ٢', 'الأسبوع ٣', 'الأسبوع ٤'],
                datasets: [
                    {
                        label: 'المشاهدات',
                        data: [320000, 680000, 920000, 1466294],
                        borderColor: '#4361EE',
                        backgroundColor: gradient1,
                        borderWidth: 4,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#4361EE',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 6,
                        pointHoverRadius: 8
                    },
                    {
                        label: 'الإعجابات',
                        data: [12000, 24000, 35000, 48091],
                        borderColor: '#3A86FF',
                        backgroundColor: gradient2,
                        borderWidth: 4,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#3A86FF',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 6,
                        pointHoverRadius: 8
                    },
                    {
                        label: 'المشاركات',
                        data: [2500, 5200, 7800, 9508],
                        borderColor: '#FF6B6B',
                        backgroundColor: gradient3,
                        borderWidth: 4,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#FF6B6B',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 6,
                        pointHoverRadius: 8
                    }
                ]
            };
            
            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#2B2D42',
                            font: {
                                size: 14,
                                family: 'Tajawal',
                                weight: 'bold'
                            },
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#2B2D42',
                        bodyColor: '#6C757D',
                        borderColor: '#E9ECEF',
                        borderWidth: 1,
                        cornerRadius: 12,
                        displayColors: true,
                        boxPadding: 5,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    if (context.parsed.y >= 1000000) {
                                        label += (context.parsed.y / 1000000).toFixed(1) + 'M';
                                    } else if (context.parsed.y >= 1000) {
                                        label += (context.parsed.y / 1000).toFixed(0) + 'K';
                                    } else {
                                        label += context.parsed.y;
                                    }
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#6C757D',
                            font: {
                                family: 'Tajawal',
                                size: 12,
                                weight: '500'
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#6C757D',
                            font: {
                                family: 'Tajawal',
                                size: 12,
                                weight: '500'
                            },
                            callback: function(value) {
                                if (value >= 1000000) {
                                    return (value / 1000000).toFixed(1) + 'M';
                                } else if (value >= 1000) {
                                    return (value / 1000).toFixed(0) + 'K';
                                }
                                return value;
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            };
            
            window.chartInstances.engagementChart = new Chart(context, {
                type: 'line',
                data: data,
                options: options
            });
            
            return window.chartInstances.engagementChart;
        }

        // مخطط توزيع التفاعل حسب المنصة - تصميم أبيض
        function initPlatformChart() {
            const ctx = document.getElementById('platformChart');
            if (!ctx) return null;
            
            if (window.chartInstances.platformChart) {
                window.chartInstances.platformChart.destroy();
            }
            
            const context = ctx.getContext('2d');
            
            const data = {
                labels: ['تيك توك', 'إنستغرام', 'تويتر', 'يوتيوب', 'فيسبوك'],
                datasets: [{
                    data: [65, 15, 10, 7, 3],
                    backgroundColor: [
                        '#4361EE',
                        '#3A86FF',
                        '#FF6B6B',
                        '#06D6A0',
                        '#FFD166'
                    ],
                    borderWidth: 0,
                    hoverOffset: 20,
                    spacing: 5
                }]
            };
            
            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            color: '#2B2D42',
                            font: {
                                family: 'Tajawal',
                                size: 13,
                                weight: 'bold'
                            },
                            padding: 25,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            boxHeight: 8
                        }
                    },
                    tooltip: {
                        rtl: true,
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#2B2D42',
                        bodyColor: '#6C757D',
                        borderColor: '#E9ECEF',
                        borderWidth: 1,
                        cornerRadius: 12,
                        bodyFont: {
                            family: 'Tajawal',
                            size: 12
                        },
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.parsed}%`;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutQuart'
                },
                cutout: '45%'
            };
            
            window.chartInstances.platformChart = new Chart(context, {
                type: 'doughnut',
                data: data,
                options: options
            });
            
            return window.chartInstances.platformChart;
        }

        // مخطط توزيع التفاعل حسب نوع المحتوى - تصميم أبيض
        function initContentTypeChart() {
            const ctx = document.getElementById('contentTypeChart');
            if (!ctx) return null;
            
            if (window.chartInstances.contentTypeChart) {
                window.chartInstances.contentTypeChart.destroy();
            }
            
            const context = ctx.getContext('2d');
            
            const data = {
                labels: ['فيديوهات قصيرة', 'فيديوهات طويلة', 'صور', 'ستوريات', 'بث مباشر'],
                datasets: [{
                    data: [45, 25, 15, 10, 5],
                    backgroundColor: [
                        '#4361EE',
                        '#3A86FF',
                        '#FF6B6B',
                        '#06D6A0',
                        '#FFD166'
                    ],
                    borderWidth: 0,
                    hoverOffset: 20,
                    spacing: 5
                }]
            };
            
            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            color: '#2B2D42',
                            font: {
                                family: 'Tajawal',
                                size: 13,
                                weight: 'bold'
                            },
                            padding: 25,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            boxHeight: 8
                        }
                    },
                    tooltip: {
                        rtl: true,
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#2B2D42',
                        bodyColor: '#6C757D',
                        borderColor: '#E9ECEF',
                        borderWidth: 1,
                        cornerRadius: 12,
                        bodyFont: {
                            family: 'Tajawal',
                            size: 12
                        },
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.parsed}%`;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutQuart'
                },
                cutout: '40%'
            };
            
            window.chartInstances.contentTypeChart = new Chart(context, {
                type: 'doughnut',
                data: data,
                options: options
            });
            
            return window.chartInstances.contentTypeChart;
        }

        // مخطط المقارنة - تصميم أبيض
        function initComparisonChart() {
            const ctx = document.getElementById('comparisonChart');
            if (!ctx) return null;
            
            if (window.chartInstances.comparisonChart) {
                window.chartInstances.comparisonChart.destroy();
            }
            
            const context = ctx.getContext('2d');
            
            const gradient1 = context.createLinearGradient(0, 0, 0, 400);
            gradient1.addColorStop(0, '#4361EE');
            gradient1.addColorStop(0.7, '#3A86FF');
            gradient1.addColorStop(1, '#4CC9F0');
            
            const gradient2 = context.createLinearGradient(0, 0, 0, 400);
            gradient2.addColorStop(0, '#FF6B6B');
            gradient2.addColorStop(0.7, '#FF8E8E');
            gradient2.addColorStop(1, '#FFB4B4');

            const data = {
                labels: ['👁️ المشاهدات', '❤️ الإعجابات', '🔄 المشاركات', '💬 التعليقات', '📈 معدل التفاعل'],
                datasets: [
                    {
                        label: '🔥 حملتنا',
                        data: [1466, 48, 9.5, 4.6, 7.2],
                        backgroundColor: gradient1,
                        borderColor: '#4361EE',
                        borderWidth: 3,
                        borderRadius: 15,
                        borderSkipped: false,
                        barPercentage: 0.6,
                        categoryPercentage: 0.7,
                    },
                    {
                        label: '📊 المتوسط الصناعي',
                        data: [850, 28, 5.2, 2.8, 4.1],
                        backgroundColor: gradient2,
                        borderColor: '#FF6B6B',
                        borderWidth: 3,
                        borderRadius: 15,
                        borderSkipped: false,
                        barPercentage: 0.6,
                        categoryPercentage: 0.7,
                    }
                ]
            };

            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#2B2D42',
                            font: {
                                size: 14,
                                family: 'Tajawal',
                                weight: 'bold'
                            },
                            padding: 25,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 12,
                            boxHeight: 12
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.98)',
                        titleColor: '#4361EE',
                        bodyColor: '#2B2D42',
                        borderColor: '#4361EE',
                        borderWidth: 2,
                        cornerRadius: 15,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                        padding: 15,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label + ' 🎯';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    if (context.dataIndex === 4) {
                                        label += context.parsed.y + '% 📈';
                                    } else if (context.parsed.y >= 1000) {
                                        label += (context.parsed.y / 1000).toFixed(1) + 'K 🚀';
                                    } else {
                                        label += context.parsed.y;
                                    }
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(67, 97, 238, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#2B2D42',
                            font: {
                                family: 'Tajawal',
                                size: 13,
                                weight: '700'
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(67, 97, 238, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#6C757D',
                            font: {
                                family: 'Tajawal',
                                size: 12,
                                weight: '600'
                            },
                            callback: function(value) {
                                if (value >= 1000) {
                                    return (value / 1000).toFixed(0) + 'K';
                                }
                                return value;
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutElastic'
                }
            };

            window.chartInstances.comparisonChart = new Chart(context, {
                type: 'bar',
                data: data,
                options: options
            });
            
            return window.chartInstances.comparisonChart;
        }

        // مخطط توزيع الجمهور حسب المدن - مخطط جديد
        function initCitiesChart() {
            const ctx = document.getElementById('citiesChart');
            if (!ctx) return null;
            
            if (window.chartInstances.citiesChart) {
                window.chartInstances.citiesChart.destroy();
            }
            
            const context = ctx.getContext('2d');
            
            const data = {
                labels: ['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'الخبر', 'الطائف', 'بريدة'],
                datasets: [{
                    label: 'نسبة التفاعل',
                    data: [35, 25, 15, 8, 7, 5, 3, 2],
                    backgroundColor: [
                        '#4361EE',
                        '#3A86FF',
                        '#FF6B6B',
                        '#06D6A0',
                        '#FFD166',
                        '#7209B7',
                        '#FB5607',
                        '#4CC9F0'
                    ],
                    borderWidth: 0,
                    hoverOffset: 20,
                    spacing: 5
                }]
            };
            
            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            color: '#2B2D42',
                            font: {
                                family: 'Tajawal',
                                size: 13,
                                weight: 'bold'
                            },
                            padding: 25,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            boxHeight: 8
                        }
                    },
                    tooltip: {
                        rtl: true,
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#2B2D42',
                        bodyColor: '#6C757D',
                        borderColor: '#E9ECEF',
                        borderWidth: 1,
                        cornerRadius: 12,
                        bodyFont: {
                            family: 'Tajawal',
                            size: 12
                        },
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.parsed}% من التفاعل`;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutQuart'
                },
                cutout: '45%'
            };
            
            window.chartInstances.citiesChart = new Chart(context, {
                type: 'doughnut',
                data: data,
                options: options
            });
            
            return window.chartInstances.citiesChart;
        }
        // مخطط التفاعل الأسبوعي - متجاوب تماماً
function initChart() {
    const ctx = document.getElementById('engagementChart');
    if (!ctx) return null;
    
    if (window.chartInstances.engagementChart) {
        window.chartInstances.engagementChart.destroy();
    }
    
    const isMobile = window.innerWidth < 768;
    
    const data = {
        labels: isMobile ? ['أ1', 'أ2', 'أ3', 'أ4'] : ['الأسبوع ١', 'الأسبوع ٢', 'الأسبوع ٣', 'الأسبوع ٤'],
        datasets: [
            {
                label: 'المشاهدات',
                data: [320000, 680000, 920000, 1466294],
                borderColor: '#4361EE',
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                borderWidth: isMobile ? 3 : 4,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#4361EE',
                pointBorderColor: '#ffffff',
                pointBorderWidth: isMobile ? 2 : 3,
                pointRadius: isMobile ? 4 : 6,
                pointHoverRadius: isMobile ? 6 : 8
            },
            {
                label: 'الإعجابات',
                data: [12000, 24000, 35000, 48091],
                borderColor: '#3A86FF',
                backgroundColor: 'rgba(58, 134, 255, 0.1)',
                borderWidth: isMobile ? 3 : 4,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#3A86FF',
                pointBorderColor: '#ffffff',
                pointBorderWidth: isMobile ? 2 : 3,
                pointRadius: isMobile ? 4 : 6,
                pointHoverRadius: isMobile ? 6 : 8
            }
        ]
    };
    
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: isMobile ? 'bottom' : 'top',
                labels: {
                    color: '#2B2D42',
                    font: {
                        size: isMobile ? 11 : 14,
                        family: 'Tajawal',
                        weight: 'bold'
                    },
                    padding: isMobile ? 10 : 20,
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#2B2D42',
                bodyColor: '#6C757D',
                borderColor: '#E9ECEF',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: true,
                bodyFont: {
                    size: isMobile ? 10 : 12
                },
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            if (context.parsed.y >= 1000000) {
                                label += (context.parsed.y / 1000000).toFixed(1) + 'M';
                            } else if (context.parsed.y >= 1000) {
                                label += (context.parsed.y / 1000).toFixed(0) + 'K';
                            } else {
                                label += context.parsed.y;
                            }
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    color: '#6C757D',
                    font: {
                        family: 'Tajawal',
                        size: isMobile ? 9 : 12,
                        weight: '500'
                    }
                }
            },
            y: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    color: '#6C757D',
                    font: {
                        family: 'Tajawal',
                        size: isMobile ? 9 : 12,
                        weight: '500'
                    },
                    callback: function(value) {
                        if (value >= 1000000) {
                            return (value / 1000000).toFixed(1) + 'M';
                        } else if (value >= 1000) {
                            return (value / 1000).toFixed(0) + 'K';
                        }
                        return value;
                    }
                }
            }
        },
        animation: {
            duration: 2000,
            easing: 'easeOutQuart'
        }
    };
    
    window.chartInstances.engagementChart = new Chart(ctx, {
        type: 'line',
        data: data,
        options: options
    });
    
    return window.chartInstances.engagementChart;
}

// مخطط توزيع المنصات - متجاوب تماماً
function initPlatformChart() {
    const ctx = document.getElementById('platformChart');
    if (!ctx) return null;
    
    if (window.chartInstances.platformChart) {
        window.chartInstances.platformChart.destroy();
    }
    
    const isMobile = window.innerWidth < 768;
    
    const data = {
        labels: isMobile ? ['تيك توك', 'إنستغرام', 'تويتر', 'يوتيوب', 'فيسبوك'] : 
                          ['تيك توك', 'إنستغرام', 'تويتر', 'يوتيوب', 'فيسبوك'],
        datasets: [{
            data: [65, 15, 10, 7, 3],
            backgroundColor: [
                '#4361EE',
                '#3A86FF',
                '#FF6B6B',
                '#06D6A0',
                '#FFD166'
            ],
            borderWidth: 0,
            hoverOffset: isMobile ? 15 : 20,
        }]
    };
    
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: isMobile ? 'bottom' : 'right',
                rtl: true,
                labels: {
                    color: '#2B2D42',
                    font: {
                        family: 'Tajawal',
                        size: isMobile ? 10 : 13,
                        weight: 'bold'
                    },
                    padding: isMobile ? 10 : 25,
                    usePointStyle: true,
                    pointStyle: 'circle',
                    boxWidth: 6,
                    boxHeight: 6
                }
            },
            tooltip: {
                rtl: true,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#2B2D42',
                bodyColor: '#6C757D',
                borderColor: '#E9ECEF',
                borderWidth: 1,
                cornerRadius: 8,
                bodyFont: {
                    family: 'Tajawal',
                    size: isMobile ? 10 : 12
                },
                callbacks: {
                    label: function(context) {
                        return `${context.label}: ${context.parsed}%`;
                    }
                }
            }
        },
        animation: {
            animateScale: true,
            animateRotate: true,
            duration: 2000,
            easing: 'easeOutQuart'
        },
        cutout: isMobile ? '60%' : '45%'
    };
    
    window.chartInstances.platformChart = new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: options
    });
    
    return window.chartInstances.platformChart;
}

// مخطط توزيع المدن - متجاوب تماماً
function initCitiesChart() {
    const ctx = document.getElementById('citiesChart');
    if (!ctx) return null;
    
    if (window.chartInstances.citiesChart) {
        window.chartInstances.citiesChart.destroy();
    }
    
    const isMobile = window.innerWidth < 768;
    
    const data = {
        labels: isMobile ? ['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'الخبر', 'الطائف', 'بريدة'] : 
                          ['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'الخبر', 'الطائف', 'بريدة'],
        datasets: [{
            label: 'نسبة التفاعل',
            data: [35, 25, 15, 8, 7, 5, 3, 2],
            backgroundColor: [
                '#4361EE', '#3A86FF', '#FF6B6B', '#06D6A0',
                '#FFD166', '#7209B7', '#FB5607', '#4CC9F0'
            ],
            borderWidth: 0,
            hoverOffset: isMobile ? 15 : 20,
        }]
    };
    
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: isMobile ? 'bottom' : 'right',
                rtl: true,
                labels: {
                    color: '#2B2D42',
                    font: {
                        family: 'Tajawal',
                        size: isMobile ? 10 : 13,
                        weight: 'bold'
                    },
                    padding: isMobile ? 10 : 25,
                    usePointStyle: true,
                    pointStyle: 'circle',
                    boxWidth: 6,
                    boxHeight: 6
                }
            },
            tooltip: {
                rtl: true,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#2B2D42',
                bodyColor: '#6C757D',
                borderColor: '#E9ECEF',
                borderWidth: 1,
                cornerRadius: 8,
                bodyFont: {
                    family: 'Tajawal',
                    size: isMobile ? 10 : 12
                },
                callbacks: {
                    label: function(context) {
                        return `${context.label}: ${context.parsed}% من التفاعل`;
                    }
                }
            }
        },
        animation: {
            animateScale: true,
            animateRotate: true,
            duration: 2000,
            easing: 'easeOutQuart'
        },
        cutout: isMobile ? '60%' : '45%'
    };
    
    window.chartInstances.citiesChart = new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: options
    });
    
    return window.chartInstances.citiesChart;
}

// مخطط المقارنة - متجاوب تماماً
function initComparisonChart() {
    const ctx = document.getElementById('comparisonChart');
    if (!ctx) return null;
    
    if (window.chartInstances.comparisonChart) {
        window.chartInstances.comparisonChart.destroy();
    }
    
    const isMobile = window.innerWidth < 768;
    
    const data = {
        labels: isMobile ? 
            ['👁️ المشاهدات', '❤️ الإعجابات', '🔄 المشاركات', '💬 التعليقات', '📈 التفاعل'] :
            ['👁️ المشاهدات', '❤️ الإعجابات', '🔄 المشاركات', '💬 التعليقات', '📈 معدل التفاعل'],
        datasets: [
            {
                label: 'حملتنا',
                data: [1466, 48, 9.5, 4.6, 7.2],
                backgroundColor: '#4361EE',
                borderColor: '#4361EE',
                borderWidth: isMobile ? 2 : 3,
                borderRadius: isMobile ? 8 : 15,
                barPercentage: isMobile ? 0.9 : 0.6,
                categoryPercentage: isMobile ? 0.9 : 0.7,
            },
            {
                label: 'المتوسط',
                data: [850, 28, 5.2, 2.8, 4.1],
                backgroundColor: '#FF6B6B',
                borderColor: '#FF6B6B',
                borderWidth: isMobile ? 2 : 3,
                borderRadius: isMobile ? 8 : 15,
                barPercentage: isMobile ? 0.9 : 0.6,
                categoryPercentage: isMobile ? 0.9 : 0.7,
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: isMobile ? 'bottom' : 'top',
                labels: {
                    color: '#2B2D42',
                    font: {
                        size: isMobile ? 11 : 14,
                        family: 'Tajawal',
                        weight: 'bold'
                    },
                    padding: isMobile ? 10 : 25,
                    usePointStyle: true,
                    pointStyle: 'circle',
                    boxWidth: 8,
                    boxHeight: 8
                }
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.98)',
                titleColor: '#4361EE',
                bodyColor: '#2B2D42',
                borderColor: '#4361EE',
                borderWidth: 2,
                cornerRadius: 8,
                bodyFont: {
                    size: isMobile ? 10 : 12
                },
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label;
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            if (context.dataIndex === 4) {
                                label += context.parsed.y + '%';
                            } else if (context.parsed.y >= 1000) {
                                label += (context.parsed.y / 1000).toFixed(1) + 'K';
                            } else {
                                label += context.parsed.y;
                            }
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(67, 97, 238, 0.1)',
                    drawBorder: false
                },
                ticks: {
                    color: '#2B2D42',
                    font: {
                        family: 'Tajawal',
                        size: isMobile ? 9 : 13,
                        weight: '700'
                    }
                }
            },
            y: {
                grid: {
                    color: 'rgba(67, 97, 238, 0.1)',
                    drawBorder: false
                },
                ticks: {
                    color: '#6C757D',
                    font: {
                        family: 'Tajawal',
                        size: isMobile ? 9 : 12,
                        weight: '600'
                    },
                    callback: function(value) {
                        if (value >= 1000) {
                            return (value / 1000).toFixed(0) + 'K';
                        }
                        return value;
                    }
                }
            }
        },
        animation: {
            duration: 2000,
            easing: 'easeOutElastic'
        }
    };

    window.chartInstances.comparisonChart = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: options
    });
    
    return window.chartInstances.comparisonChart;
}

// إعادة رسم جميع الـ Charts عند تغيير حجم النافذة
window.addEventListener('resize', function() {
    if (window.chartInstances) {
        Object.values(window.chartInstances).forEach(chart => {
            if (chart && typeof chart.destroy === 'function') {
                chart.destroy();
            }
        });
        window.chartInstances = {};
        
        setTimeout(() => {
            initializeAllCharts();
        }, 300);
    }
});

// دالة إعادة تهيئة جميع الـ Charts
function initializeAllCharts() {
    const charts = [
        { name: 'engagementChart', func: initChart },
        { name: 'platformChart', func: initPlatformChart },
        { name: 'contentTypeChart', func: initContentTypeChart },
        { name: 'comparisonChart', func: initComparisonChart },
        { name: 'citiesChart', func: initCitiesChart },
        { name: 'metricsChart', func: initMetricsChart }
    ];
    
    charts.forEach(chartConfig => {
        try {
            const chart = chartConfig.func();
            if (chart) {
                window.chartInstances[chartConfig.name] = chart;
            }
        } catch (error) {
            console.error(`خطأ في تهيئة ${chartConfig.name}:`, error);
        }
    });
}
        // مخطط المقاييس الزمنية - تصميم أبيض
        function initMetricsChart() {
            const ctx = document.getElementById('metricsChart');
            if (!ctx) return null;
            
            if (window.chartInstances.metricsChart) {
                window.chartInstances.metricsChart.destroy();
            }
            
            const context = ctx.getContext('2d');
            
            const gradient1 = context.createLinearGradient(0, 0, 0, 400);
            gradient1.addColorStop(0, 'rgba(6, 214, 160, 0.6)');
            gradient1.addColorStop(0.5, 'rgba(6, 214, 160, 0.3)');
            gradient1.addColorStop(1, 'rgba(6, 214, 160, 0.1)');
            
            const gradient2 = context.createLinearGradient(0, 0, 0, 400);
            gradient2.addColorStop(0, 'rgba(255, 107, 107, 0.6)');
            gradient2.addColorStop(0.5, 'rgba(255, 107, 107, 0.3)');
            gradient2.addColorStop(1, 'rgba(255, 107, 107, 0.1)');

            const data = {
                labels: ['يناير 📅', 'فبراير 📅', 'مارس 📅', 'أبريل 📅', 'مايو 📅', 'يونيو 📅', 'يوليو 📅', 'أغسطس 📅', 'سبتمبر 🎯'],
                datasets: [
                    {
                        label: '📈 معدل التحويل',
                        data: [2.1, 2.8, 3.2, 4.1, 5.2, 6.1, 5.8, 6.5, 7.2],
                        backgroundColor: gradient1,
                        borderColor: '#06D6A0',
                        borderWidth: 4,
                        fill: true,
                        tension: 0.5,
                        pointBackgroundColor: '#06D6A0',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 6,
                        pointHoverRadius: 10,
                        pointStyle: 'circle'
                    },
                    {
                        label: '🚀 معدل المشاركة',
                        data: [3.2, 3.8, 4.5, 5.1, 5.8, 6.4, 6.1, 6.8, 7.5],
                        backgroundColor: gradient2,
                        borderColor: '#FF6B6B',
                        borderWidth: 4,
                        fill: true,
                        tension: 0.5,
                        pointBackgroundColor: '#FF6B6B',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 3,
                        pointRadius: 6,
                        pointHoverRadius: 10,
                        pointStyle: 'circle'
                    }
                ]
            };

            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#2B2D42',
                            font: {
                                size: 14,
                                family: 'Tajawal',
                                weight: 'bold'
                            },
                            padding: 25,
                            usePointStyle: true,
                            pointStyle: 'star',
                            boxWidth: 12,
                            boxHeight: 12
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.98)',
                        titleColor: '#2B2D42',
                        bodyColor: '#4361EE',
                        borderColor: '#4361EE',
                        borderWidth: 2,
                        cornerRadius: 15,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                        padding: 15,
                        callbacks: {
                            label: function(context) {
                                const trend = context.datasetIndex === 0 ? 
                                    (context.parsed.y > 5 ? '📈' : '📉') : 
                                    (context.parsed.y > 6 ? '🚀' : '📊');
                                return `${context.dataset.label}: ${context.parsed.y}% ${trend}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(67, 97, 238, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#2B2D42',
                            font: {
                                family: 'Tajawal',
                                size: 12,
                                weight: '700'
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(67, 97, 238, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#6C757D',
                            font: {
                                family: 'Tajawal',
                                size: 12,
                                weight: '600'
                            },
                            callback: function(value) {
                                return value + '% 🎯';
                            }
                        },
                        min: 0,
                        max: 10
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutElastic'
                }
            };

            window.chartInstances.metricsChart = new Chart(context, {
                type: 'line',
                data: data,
                options: options
            });
            
            return window.chartInstances.metricsChart;
        }

        // دالة إعادة تهيئة جميع الـ Charts
        function initializeAllCharts() {
            console.log('جاري تهيئة جميع الرسوم البيانية...');
            
            // تأكد من تدمير الـ Charts القديمة أولاً
            if (window.chartInstances) {
                Object.values(window.chartInstances).forEach(chart => {
                    if (chart && typeof chart.destroy === 'function') {
                        chart.destroy();
                    }
                });
            }
            window.chartInstances = {};
            
            // تهيئة جميع الرسوم البيانية مع التعامل مع الأخطاء
            const charts = [
                { name: 'engagementChart', func: initChart },
                { name: 'platformChart', func: initPlatformChart },
                { name: 'contentTypeChart', func: initContentTypeChart },
                { name: 'comparisonChart', func: initComparisonChart },
                { name: 'citiesChart', func: initCitiesChart },
                { name: 'metricsChart', func: initMetricsChart }
            ];
            
            charts.forEach(chartConfig => {
                try {
                    const chart = chartConfig.func();
                    if (chart) {
                        window.chartInstances[chartConfig.name] = chart;
                    }
                } catch (error) {
                    console.error(`خطأ في تهيئة ${chartConfig.name}:`, error);
                }
            });
            
            console.log('تم تهيئة جميع الرسوم البيانية بنجاح');
        }

        // نظام السمات المحسن
        
// نظام السمات المحسن - مع إصلاح ألوان الـ Charts
function initThemes() {
    const themesBtn = document.querySelector('.themes-btn');
    const themesPanel = document.getElementById('themesPanel');
    const themeOptions = document.querySelectorAll('.theme-option');
    
    // Toggle themes panel
    themesBtn.addEventListener('click', function() {
        themesPanel.classList.toggle('active');
    });
    
    // Apply theme
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            
            // Remove active class from all options
            themeOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to selected option
            this.classList.add('active');
            
            // Apply theme
            applyTheme(theme);
            
            // Close panel after selection
            setTimeout(() => {
                themesPanel.classList.remove('active');
            }, 500);
        });
    });
    
    // Apply theme function - كاملة ومحدثة ومصححة
    function applyTheme(theme) {
        const root = document.documentElement;
        const body = document.body;
        
        // Reset all styles first
        body.classList.remove('theme-midnight', 'theme-forest', 'theme-royal', 'theme-sunset', 'theme-coffee', 'theme-ocean', 
            'theme-purple', 'theme-emerald', 'theme-rose', 'theme-amber', 'theme-cyan', 'theme-lime', 'theme-pink', 
            'theme-indigo', 'theme-teal', 'theme-orange', 'theme-violet', 'theme-sky', 'theme-fuchsia', 'theme-stone', 
            'theme-zinc', 'theme-neutral');
        
        // إعادة تعيين جميع المتغيرات إلى القيم الافتراضية أولاً
        resetToDefaultColors(root);
        
        let celebrationColors = {
            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
            text: '#333'
        };

        let chartColors = {
            primary: '#4361EE',
            secondary: '#3A86FF',
            accent: '#FF6B6B',
            success: '#06D6A0',
            warning: '#FFD166'
        };
        
        switch(theme) {
            case 'default':
                // الأزرق الداكن - لا حاجة لتغيير أي شيء
                break;
                
            case 'midnight':
                body.classList.add('theme-midnight');
                setDarkThemeColors(root, '#4A90E2', '#5FA8FF');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #4A90E2, #5FA8FF)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#4A90E2',
                    secondary: '#5FA8FF',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'forest':
                body.classList.add('theme-forest');
                setDarkThemeColors(root, '#52B788', '#74C69D');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #52B788, #74C69D)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#52B788',
                    secondary: '#74C69D',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'royal':
                body.classList.add('theme-royal');
                setDarkThemeColors(root, '#7B68EE', '#9370DB');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #7B68EE, #9370DB)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#7B68EE',
                    secondary: '#9370DB',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'sunset':
                body.classList.add('theme-sunset');
                setDarkThemeColors(root, '#FF6B6B', '#FF8E8E');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#FF6B6B',
                    secondary: '#FF8E8E',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'coffee':
                body.classList.add('theme-coffee');
                setDarkThemeColors(root, '#8B4513', '#A0522D');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #8B4513, #A0522D)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#8B4513',
                    secondary: '#A0522D',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'ocean':
                body.classList.add('theme-ocean');
                setDarkThemeColors(root, '#006994', '#008B8B');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #006994, #008B8B)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#006994',
                    secondary: '#008B8B',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'purple':
                body.classList.add('theme-purple');
                setDarkThemeColors(root, '#6A0DAD', '#8A2BE2');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #6A0DAD, #8A2BE2)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#6A0DAD',
                    secondary: '#8A2BE2',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'emerald':
                body.classList.add('theme-emerald');
                setDarkThemeColors(root, '#006400', '#008000');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #006400, #008000)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#006400',
                    secondary: '#008000',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'rose':
                body.classList.add('theme-rose');
                setDarkThemeColors(root, '#C71585', '#DB7093');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #C71585, #DB7093)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#C71585',
                    secondary: '#DB7093',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'amber':
                body.classList.add('theme-amber');
                setDarkThemeColors(root, '#FF8C00', '#FFA500');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #FF8C00, #FFA500)',
                    text: '#333'
                };
                chartColors = {
                    primary: '#FF8C00',
                    secondary: '#FFA500',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'cyan':
                body.classList.add('theme-cyan');
                setDarkThemeColors(root, '#008B8B', '#00CED1');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #008B8B, #00CED1)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#008B8B',
                    secondary: '#00CED1',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'lime':
                body.classList.add('theme-lime');
                setDarkThemeColors(root, '#32CD32', '#00FF00');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #32CD32, #00FF00)',
                    text: '#333'
                };
                chartColors = {
                    primary: '#32CD32',
                    secondary: '#00FF00',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'pink':
                body.classList.add('theme-pink');
                setDarkThemeColors(root, '#FF1493', '#FF69B4');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#FF1493',
                    secondary: '#FF69B4',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'indigo':
                body.classList.add('theme-indigo');
                setDarkThemeColors(root, '#4B0082', '#6A5ACD');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #4B0082, #6A5ACD)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#4B0082',
                    secondary: '#6A5ACD',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'teal':
                body.classList.add('theme-teal');
                setDarkThemeColors(root, '#008080', '#20B2AA');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #008080, #20B2AA)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#008080',
                    secondary: '#20B2AA',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'orange':
                body.classList.add('theme-orange');
                setDarkThemeColors(root, '#FF4500', '#FF6347');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #FF4500, #FF6347)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#FF4500',
                    secondary: '#FF6347',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'violet':
                body.classList.add('theme-violet');
                setDarkThemeColors(root, '#8A2BE2', '#9400D3');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #8A2BE2, #9400D3)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#8A2BE2',
                    secondary: '#9400D3',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'sky':
                body.classList.add('theme-sky');
                setDarkThemeColors(root, '#00BFFF', '#87CEEB');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #00BFFF, #87CEEB)',
                    text: '#333'
                };
                chartColors = {
                    primary: '#00BFFF',
                    secondary: '#87CEEB',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'fuchsia':
                body.classList.add('theme-fuchsia');
                setDarkThemeColors(root, '#FF00FF', '#DDA0DD');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #FF00FF, #DDA0DD)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#FF00FF',
                    secondary: '#DDA0DD',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'stone':
                body.classList.add('theme-stone');
                setDarkThemeColors(root, '#696969', '#808080');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #696969, #808080)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#696969',
                    secondary: '#808080',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'zinc':
                body.classList.add('theme-zinc');
                setDarkThemeColors(root, '#2F4F4F', '#708090');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #2F4F4F, #708090)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#2F4F4F',
                    secondary: '#708090',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
                
            case 'neutral':
                body.classList.add('theme-neutral');
                setDarkThemeColors(root, '#556B2F', '#6B8E23');
                celebrationColors = {
                    background: 'linear-gradient(135deg, #556B2F, #6B8E23)',
                    text: '#FFFFFF'
                };
                chartColors = {
                    primary: '#556B2F',
                    secondary: '#6B8E23',
                    accent: '#FF6B6B',
                    success: '#52B788',
                    warning: '#FFD166'
                };
                break;
        }
        
        // تحديث لون التهنئة
        updateCelebrationColors(celebrationColors);
        
        // تحديث ألوان الـ Charts
        updateChartColors(chartColors);
        
        // إعادة رسم الـ Charts مع الألوان الجديدة
        setTimeout(() => {
            if (window.chartInstances) {
                Object.values(window.chartInstances).forEach(chart => {
                    if (chart && typeof chart.destroy === 'function') {
                        chart.destroy();
                    }
                });
                window.chartInstances = {};
                
                // إعادة تهيئة جميع الـ Charts
                initializeAllCharts();
            }
            
            const notificationSystem = new NotificationSystem();
            notificationSystem.show(`تم تطبيق سمة ${getThemeName(theme)} بنجاح 🎨`, 'success', 3000);
        }, 500);
    }
    
    // تحديث ألوان التهنئة
    function updateCelebrationColors(colors) {
        const celebrationElement = document.querySelector('.million-celebration-right');
        if (celebrationElement) {
            celebrationElement.style.background = colors.background;
            celebrationElement.style.color = colors.text;
        }
        
        // تحديث ألوان التهاني الداخلية أيضاً
        const inlineCelebrations = document.querySelectorAll('.inline-celebration');
        inlineCelebrations.forEach(celeb => {
            celeb.style.background = colors.background;
            celeb.style.color = colors.text;
        });
    }
    
    // تحديث ألوان الـ Charts
    function updateChartColors(colors) {
        const root = document.documentElement;
        root.style.setProperty('--chart-primary', colors.primary);
        root.style.setProperty('--chart-secondary', colors.secondary);
        root.style.setProperty('--chart-accent', colors.accent);
        root.style.setProperty('--chart-success', colors.success);
        root.style.setProperty('--chart-warning', colors.warning);
    }
    
    // دوال مساعدة لتعيين الألوان
    function resetToDefaultColors(root) {
        // إعادة تعيين جميع المتغيرات إلى القيم الافتراضية
        root.style.setProperty('--primary', '#4361EE');
        root.style.setProperty('--secondary', '#3A86FF');
        root.style.setProperty('--accent', '#FF6B6B');
        root.style.setProperty('--success', '#06D6A0');
        root.style.setProperty('--warning', '#FFD166');
        root.style.setProperty('--ai-color', '#7209B7');
        root.style.setProperty('--text-dark', '#2B2D42');
        root.style.setProperty('--text-gray', '#6C757D');
        root.style.setProperty('--light', '#F8F9FA');
        root.style.setProperty('--light-blue', '#E9F0FF');
        root.style.setProperty('--light-pink', '#FFE9EC');
        root.style.setProperty('--light-green', '#E8F8F3');
        root.style.setProperty('--light-yellow', '#FFF9E6');
        root.style.setProperty('--light-purple', '#F3E8FF');
        
        // ألوان الـ Charts - إبقاء النص أسود دائماً
        root.style.setProperty('--chart-text', '#2B2D42'); // أسود
        root.style.setProperty('--chart-grid', 'rgba(0, 0, 0, 0.05)');
        root.style.setProperty('--chart-bg', 'rgba(255, 255, 255, 0.1)');
        
        // ألوان الـ Charts الافتراضية
        root.style.setProperty('--chart-primary', '#4361EE');
        root.style.setProperty('--chart-secondary', '#3A86FF');
        root.style.setProperty('--chart-accent', '#FF6B6B');
        root.style.setProperty('--chart-success', '#06D6A0');
        root.style.setProperty('--chart-warning', '#FFD166');
    }
    
    function setDarkThemeColors(root, primary, secondary) {
        root.style.setProperty('--primary', primary);
        root.style.setProperty('--secondary', secondary);
        root.style.setProperty('--accent', '#FF6B6B');
        root.style.setProperty('--success', '#52B788');
        root.style.setProperty('--warning', '#FFD166');
        root.style.setProperty('--ai-color', '#9D4EDD');
        root.style.setProperty('--text-dark', '#FFFFFF');
        root.style.setProperty('--text-gray', '#B8C2CC');
        root.style.setProperty('--light', '#1A1F2E');
        root.style.setProperty('--light-blue', '#2A3147');
        root.style.setProperty('--light-pink', '#2A2835');
        root.style.setProperty('--light-green', '#1E2A2A');
        root.style.setProperty('--light-yellow', '#2A2A1E');
        root.style.setProperty('--light-purple', '#2A1F3A');
        
        // ألوان الـ Charts - إبقاء النص أسود دائماً حتى في السمات الداكنة
        root.style.setProperty('--chart-text', '#2B2D42'); // أسود
        root.style.setProperty('--chart-grid', 'rgba(0, 0, 0, 0.05)');
        root.style.setProperty('--chart-bg', 'rgba(255, 255, 255, 0.1)');
    }
    
    // دالة للحصول على اسم السمة
    function getThemeName(theme) {
        const names = {
            'default': 'الأزرق الداكن',
            'midnight': 'منتصف الليل',
            'forest': 'الغابة',
            'royal': 'الملكي',
            'sunset': 'الغروب',
            'coffee': 'القهوة',
            'ocean': 'المحيط',
            'purple': 'البنفسجي',
            'emerald': 'الزمردي',
            'rose': 'الوردي',
            'amber': 'الكهرماني',
            'cyan': 'السماوي',
            'lime': 'الليموني',
            'pink': 'الزهري',
            'indigo': 'النيلي',
            'teal': 'البترقي',
            'orange': 'البرتقالي',
            'violet': 'البنفسجي الفاتح',
            'sky': 'السماء',
            'fuchsia': 'الفوشيا',
            'stone': 'الحجري',
            'zinc': 'الزنك',
            'neutral': 'المحايد'
        };
        return names[theme] || 'غير معروف';
    }
}
        // بيانات الفيديوهات - 20 فيديو
        const videosData = [
            {
                id: 1,
                title: "مضغوط يمكنك! تجربة لا تُنسى",
                description: "الغد! اليوم فعالاً مميز ولذيذ وما فيه مثله ابدأ! استمتع بتجربة فريدة من نوعها.",
                views: 150000,
                likes: 4500,
                shares: 800,
                type: "trending",
                badge: "الأعلى مشاهدة"
            },
            {
                id: 2,
                title: "أذكى شي تآكله بعد كرف الدوام",
                description: "تيلك تواث: mhnds22. اكتشف أفضل وجبة بعد يوم عمل طويل ومضغوط.",
                views: 89700,
                likes: 5029,
                shares: 1200,
                type: "engagement",
                badge: "الأعلى تفاعلاً"
            },
            {
                id: 3,
                title: "النكمة الأصيلة.. تبدأ من مضغوط بيئنا",
                description: "من بيئنا بينكم نكمة المضغوط على اصولها عبر. جودة لا مثيل لها وأصالة في الطعم.",
                views: 75000,
                likes: 3200,
                shares: 900,
                type: "new",
                badge: "الأسرع نمواً"
            },
            {
                id: 4,
                title: "مضغوط بيئنا - تجربة طعم لا تُنسى",
                description: "استمتع بتجربة طعم فريدة مع مضغوط بيئنا، حيث الأصالة تلتقي بالجودة.",
                views: 120000,
                likes: 3800,
                shares: 750,
                type: "views",
                badge: "الأكثر مشاهدة"
            },
            {
                id: 5,
                title: "لماذا يفضل الجميع مضغوط بيئنا؟",
                description: "اكتشف الأسباب التي تجعل مضغوط بيئنا الخيار الأول للعائلات السعودية.",
                views: 95000,
                likes: 4200,
                shares: 1100,
                type: "trending",
                badge: "رائج"
            },
            {
                id: 6,
                title: "وصفة مضغوط بيئنا السرية",
                description: "تعرف على الوصفة السرية التي تجعل مضغوط بيئنا مميزاً عن غيره.",
                views: 82000,
                likes: 2900,
                shares: 650,
                type: "new",
                badge: "جديد"
            },
            {
                id: 7,
                title: "مضغوط بيئنا في رمضان",
                description: "استعدادات مضغوط بيئنا لشهر رمضان المبارك وعروض خاصة للعائلات.",
                views: 135000,
                likes: 5100,
                shares: 1300,
                type: "engagement",
                badge: "الأعلى تفاعلاً"
            },
            {
                id: 8,
                title: "تجربة عميل: مضغوط بيئنا غير مفهومي عن الطعام",
                description: "شاهد تجربة عميل حقيقي مع مضغوط بيئنا وكيف غيرت مفهومه عن الطعام الجاهز.",
                views: 110000,
                likes: 4700,
                shares: 950,
                type: "views",
                badge: "الأكثر مشاهدة"
            },
            {
                id: 9,
                title: "مقارنة: مضغوط بيئنا vs المطاعم الأخرى",
                description: "مقارنة شاملة بين مضغوط بيئنا والمطاعم الأخرى من حيث الجودة والسعر.",
                views: 98000,
                likes: 3400,
                shares: 800,
                type: "trending",
                badge: "رائج"
            },
            {
                id: 10,
                title: "خلف الكواليس: كيف نعد مضغوط بيئنا",
                description: "جولة حصرية خلف كواليس إعداد مضغوط بيئنا ومراحل التجهيز.",
                views: 125000,
                likes: 4400,
                shares: 1200,
                type: "new",
                badge: "جديد"
            },
            {
                id: 11,
                title: "مضغوط بيئنا في المناسبات الخاصة",
                description: "كيف يمكن لمضغوط بيئنا أن يكون الخيار الأمثل لمناسباتك الخاصة.",
                views: 89000,
                likes: 3100,
                shares: 700,
                type: "engagement",
                badge: "الأعلى تفاعلاً"
            },
            {
                id: 12,
                title: "رحلة مضغوط بيئنا من المطبخ إلى طاولتك",
                description: "تعرف على رحلة مضغوط بيئنا منذ التحضير حتى وصوله إلى طاولتك.",
                views: 105000,
                likes: 3900,
                shares: 850,
                type: "views",
                badge: "الأكثر مشاهدة"
            },
            {
                id: 13,
                title: "تجربة العائلة مع مضغوط بيئنا",
                description: "شاهد تجربة عائلة سعودية مع مضغوط بيئنا ورأيهم في الجودة والطعم.",
                views: 112000,
                likes: 4200,
                shares: 980,
                type: "engagement",
                badge: "الأعلى تفاعلاً"
            },
            {
                id: 14,
                title: "أسرار مضغوط بيئنا في ٦٠ ثانية",
                description: "اكتشف أسرار مضغوط بيئنا في فيديو سريع وممتع لا يتجاوز الدقيقة.",
                views: 98000,
                likes: 3600,
                shares: 850,
                type: "new",
                badge: "جديد"
            },
            {
                id: 15,
                title: "مقارنة الأسعار: مضغوط بيئنا vs المنافسين",
                description: "مقارنة شاملة للأسعار والقيمة بين مضغوط بيئنا والمطاعم المنافسة.",
                views: 135000,
                likes: 4800,
                shares: 1200,
                type: "views",
                badge: "الأكثر مشاهدة"
            },
            {
                id: 16,
                title: "تحضير مضغوط بيئنا خطوة بخطوة",
                description: "جولة حصرية داخل المطبخ لرؤية كيفية تحضير مضغوط بيئنا.",
                views: 108000,
                likes: 3900,
                shares: 920,
                type: "trending",
                badge: "رائج"
            },
            {
                id: 17,
                title: "آراء العملاء في مضغوط بيئنا",
                description: "مجموعة من آراء العملاء الحقيقين الذين جربوا مضغوط بيئنا.",
                views: 95000,
                likes: 3400,
                shares: 780,
                type: "engagement",
                badge: "الأعلى تفاعلاً"
            },
            {
                id: 18,
                title: "عروض مضغوط بيئنا الحصرية",
                description: "تعرف على أحدث العروض والتخفيضات الحصرية في مضغوط بيئنا.",
                views: 125000,
                likes: 4500,
                shares: 1100,
                type: "new",
                badge: "جديد"
            },
            {
                id: 19,
                title: "مضغوط بيئنا في فصل الصيف",
                description: "استمتع بمضغوط بيئنا في فصل الصيف مع عروض خاصة ومنعشة.",
                views: 115000,
                likes: 4300,
                shares: 1050,
                type: "trending",
                badge: "رائج"
            },
            {
                id: 20,
                title: "أسرار نجاح مضغوط بيئنا",
                description: "اكتشف الأسرار وراء النجاح الكبير الذي حققته مضغوط بيئنا.",
                views: 142000,
                likes: 5200,
                shares: 1350,
                type: "views",
                badge: "الأكثر مشاهدة"
            }
        ];
        
        // بيانات الجدول - 50 فيديو
        const tableData = [
            {
                id: 1,
                description: "مضغوط كبسته فيكاري... إنشاء المبلغة... تبدأ من مضغوط بيئنا",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 2,
                description: "إنشاء مضغوط بيئنا بمضغوط بيئنا ليس بين معاف طفون بالاراجي بزياد...",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 3,
                description: "من أي جرب مضغوط حاشي بيئنا للبيض؟ مضغوط بيئنا لمحاكم الزراعي لحاشي...",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 4,
                description: "مضغوط بيئنا، جربه كبسته الحاشي البددي من طرازهم مباشرة؟ و \"تُجمع يومًا لضمان الطراوة والطعم الأصي\"...",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 5,
                description: "أنشاء المبلغ... مضغوط بيئنا اسم على حساب... يضعف على سفرة، ويضغيله دهم البيت و...",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 6,
                description: "مشغوط بيتا برز جديده ميشغوط دجاج mhnds22 ميشغوط داشي",
                rating: "4.6 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 7,
                description: "لآل مشغوط داشي على صرفه ميشغوط بيتا ميشغوط داشي ميشغوط دجاج الكسيلوري",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 8,
                description: "لآل إذا كان من مشغوط بيتا نوع القادسين ميشغوط بيتا عبارتي الراجحي حاضبي بيتا كسيلور foryou Aaf",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 9,
                description: "لآل تشكل على الدعوة ميشغوط بيتا لجود انواع الزر والحجم الذين الصحكم بالزيارة وبالعقوبة مقدماً وعدهم...",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 10,
                description: "لآل الحل والذ ميشغوط داشي ممكن تدفقته عند ميشغوط بيتا ميشغوط بيتا حاضبي بيتا ميشغوط دجاج mhnds22 ميشغوط لحم",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 11,
                description: "تجربة جديدة مع مضغوط بيئنا في فرع الرياض الجديد",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 12,
                description: "عرض خاص لمضغوط بيئنا في فصل الصيف مع تخفيضات حصرية",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 13,
                description: "مقابلة حصرية مع مدير مضغوط بيئنا حول خطط التوسع المستقبلية",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 14,
                description: "ورشة عمل عن أسرار الطهي في مضغوط بيئنا",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 15,
                description: "تغطية إعلامية شاملة لنجاح حملة مضغوط بيئنا",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 16,
                description: "فعالية توقيع كتاب الطبخ الجديد لطاهي مضغوط بيئنا",
                rating: "4.6 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 17,
                description: "حفل تكريم لفريق مضغوط بيئنا على الإنجازات البارزة",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 18,
                description: "إطلاق منتج جديد في مضغوط بيئنا يلاقي إقبالاً كبيراً",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 19,
                description: "مضغوط بيئنا يحصد جائزة أفضل مطعم سعودي للعام 2025",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 20,
                description: "تعاون جديد بين مضغوط بيئنا ومنصة طلبات الطعام",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 21,
                description: "مضغوط بيئنا يوسع نطاق التوصيل ليشمل مدن جديدة",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 22,
                description: "حملة توعوية عن التغذية الصحية بالتعاون مع مضغوط بيئنا",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 23,
                description: "مضغوط بيئنا يطلق تطبيقاً جديداً للهواتف الذكية",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 24,
                description: "ورشة عمل للأطفال عن أساسيات الطهي في مضغوط بيئنا",
                rating: "4.6 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 25,
                description: "مضغوط بيئنا يحتفل بمرور 5 سنوات على تأسيسه",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 26,
                description: "تعاون فني بين مضغوط بيئنا وفنانين سعوديين",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 27,
                description: "مضغوط بيئنا يطلق خط إنتاج جديد للمنتجات المجمدة",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 28,
                description: "حملة خيرية لمضغوط بيئنا لدعم الأسر المحتاجة",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 29,
                description: "مضغوط بيئنا يحصل على شهادة الجودة العالمية",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 30,
                description: "إطلاق فرع جديد لمضغوط بيئنا في المنطقة الشرقية",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 31,
                description: "مضغوط بيئنا يقدم وصفات جديدة للموسم الشتوي",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 32,
                description: "تعاون مع أحد المؤثرين لتجربة مضغوط بيئنا",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 33,
                description: "مضغوط بيئنا في المهرجانات التراثية السعودية",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 34,
                description: "إطلاق خدمة التوصيل السريع في مضغوط بيئنا",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 35,
                description: "مضغوط بيئنا يحقق رقمًا قياسيًا في المبيعات",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 36,
                description: "ورشة عمل للطهي الحي في مضغوط بيئنا",
                rating: "4.6 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 37,
                description: "مضغوط بيئنا يقدم عروضًا خاصة للعائلات",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 38,
                description: "تعاون مع منصة طلبات الطعام لتوسيع نطاق التوصيل",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 39,
                description: "مضغوط بيئنا في فعاليات اليوم الوطني",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 40,
                description: "إطلاق قناة يوتيوب رسمية لمضغوط بيئنا",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 41,
                description: "مضغوط بيئنا يقدم وصفات صحية جديدة",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 42,
                description: "تعاون مع طاهٍ عالمي لتطوير قائمة طعام مضغوط بيئنا",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 43,
                description: "مضغوط بيئنا في المعارض الغذائية الدولية",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 44,
                description: "إطلاق خدمة الحجز المسبق في مضغوط بيئنا",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 45,
                description: "مضغوط بيئنا يحصل على تصنيف 5 نجوم في التطبيقات",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 46,
                description: "ورشة عمل للطهي التقليدي في مضغوط بيئنا",
                rating: "4.6 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 47,
                description: "مضغوط بيئنا يقدم عروضًا خاصة للأعياد",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 48,
                description: "تعاون مع جامعات محلية لتقديم وجبات طلابية",
                rating: "4.7 ⭐⭐⭐⭐⭐",
                status: "new"
            },
            {
                id: 49,
                description: "مضغوط بيئنا يحتفل بمليون عميل",
                rating: "4.9 ⭐⭐⭐⭐⭐",
                status: "trending"
            },
            {
                id: 50,
                description: "إطلاق برنامج الولاء الجديد في مضغوط بيئنا",
                rating: "4.8 ⭐⭐⭐⭐⭐",
                status: "new"
            }
        ];

        // إنشاء أنيميشن للعلامات في الخلفية
        function createSocialIconsAnimation() {
            const container = document.getElementById('socialIconsAnimation');
            const container2 = document.getElementById('socialIconsAnimation2');
            const iconCount = 20;
            
            for (let i = 0; i < iconCount; i++) {
                const icon = document.createElement('div');
                const icon2 = document.createElement('div');
                
                // أنواع العلامات
                const types = ['eye', 'heart', 'share'];
                const type = types[Math.floor(Math.random() * types.length)];
                
                icon.className = `social-icon ${type}`;
                icon2.className = `social-icon-2 ${type}`;
                
                // إعدادات العلامة الأولى
                const left = Math.random() * 100;
                const delay = Math.random() * 15;
                const duration = Math.random() * 10 + 15;
                
                icon.style.left = `${left}%`;
                icon.style.animationDelay = `${delay}s`;
                icon.style.animationDuration = `${duration}s`;
                
                // إعدادات العلامة الثانية
                const left2 = Math.random() * 100;
                const delay2 = Math.random() * 20;
                const duration2 = Math.random() * 10 + 20;
                
                icon2.style.left = `${left2}%`;
                icon2.style.animationDelay = `${delay2}s`;
                icon2.style.animationDuration = `${duration2}s`;
                
                // إضافة الأيقونة المناسبة
                if (type === 'eye') {
                    icon.innerHTML = '<i class="fas fa-eye"></i>';
                    icon2.innerHTML = '<i class="fas fa-eye"></i>';
                } else if (type === 'heart') {
                    icon.innerHTML = '<i class="fas fa-heart"></i>';
                    icon2.innerHTML = '<i class="fas fa-heart"></i>';
                } else if (type === 'share') {
                    icon.innerHTML = '<i class="fas fa-share-alt"></i>';
                    icon2.innerHTML = '<i class="fas fa-share-alt"></i>';
                }
                
                container.appendChild(icon);
                container2.appendChild(icon2);
            }
        }
        
        // إنشاء أنيميشن للنجوم
        function createStarsAnimation() {
            const container = document.getElementById('starsContainer');
            const starCount = 25;
            
            for (let i = 0; i < starCount; i++) {
                const star = document.createElement('div');
                star.className = 'star';
                star.innerHTML = '★';
                
                // إعدادات النجم
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                const delay = Math.random() * 6;
                const duration = Math.random() * 3 + 4;
                
                star.style.left = `${left}%`;
                star.style.top = `${top}%`;
                star.style.animationDelay = `${delay}s`;
                star.style.animationDuration = `${duration}s`;
                
                container.appendChild(star);
            }
        }
        
        // إنشاء جسيمات متحركة
        function createParticles() {
            const container = document.getElementById('particlesContainer');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                // إعدادات الجسيم
                const size = Math.random() * 8 + 4;
                const left = Math.random() * 100;
                const delay = Math.random() * 15;
                const duration = Math.random() * 10 + 15;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${left}%`;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                
                container.appendChild(particle);
            }
        }

        // عرض الفيديوهات
        function renderVideos(videosToShow = 6) {
            const videosGrid = document.getElementById('videosGrid');
            videosGrid.innerHTML = '';
            
            const displayedVideos = videosData.slice(0, videosToShow);
            
            displayedVideos.forEach(video => {
                const videoCard = document.createElement('div');
                videoCard.className = 'video-card';
                videoCard.setAttribute('data-type', video.type);
                
                videoCard.innerHTML = `
                    <div class="video-thumbnail">
                        <i class="fas fa-play"></i>
                        <div class="video-badge">${video.badge}</div>
                    </div>
                    <div class="video-content">
                        <h3 class="video-title">${video.title}</h3>
                        <p class="video-desc">${video.description}</p>
                        <div class="video-stats">
                            <div class="stat"><i class="fas fa-eye"></i> ${formatNumber(video.views)}</div>
                            <div class="stat"><i class="fas fa-heart"></i> ${formatNumber(video.likes)}</div>
                            <div class="stat"><i class="fas fa-share"></i> ${formatNumber(video.shares)}</div>
                        </div>
                    </div>
                `;
                
                videosGrid.appendChild(videoCard);
            });
            
            // إضافة أنيميشن للفيديوهات الجديدة
            gsap.to('.video-card', {
                opacity: 1,
                y: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power3.out"
            });
        }
        
        // تنسيق الأرقام
        function formatNumber(num) {
            if (num >= 1000000) {
                return (num / 1000000).toFixed(1) + 'M';
            } else if (num >= 1000) {
                return (num / 1000).toFixed(0) + 'K';
            }
            return num;
        }
        
        // فلتر الفيديوهات
        function initVideosFilter() {
            const filterBtns = document.querySelectorAll('.filter-btn');
            let currentFilter = 'all';
            let videosToShow = 6;
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    // إزالة النشاط من جميع الأزرار
                    filterBtns.forEach(b => b.classList.remove('active'));
                    
                    // إضافة النشاط للزر المختار
                    this.classList.add('active');
                    
                    // تطبيق الفلتر
                    currentFilter = this.getAttribute('data-filter');
                    applyFilter(currentFilter);
                    
                    // إعادة تعيين عدد الفيديوهات المعروضة
                    videosToShow = 6;
                    document.getElementById('showMoreVideosBtn').style.display = 'block';
                    document.getElementById('showLessVideosBtn').style.display = 'none';
                });
            });
            
            // تطبيق الفلتر
            function applyFilter(filter) {
                const videoCards = document.querySelectorAll('.video-card');
                
                videoCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-type') === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }
            
            // زر عرض المزيد
            const showMoreBtn = document.getElementById('showMoreVideosBtn');
            const showLessBtn = document.getElementById('showLessVideosBtn');
            
            showMoreBtn.addEventListener('click', function() {
                videosToShow += 6;
                
                if (videosToShow >= videosData.length) {
                    this.style.display = 'none';
                }
                
                if (videosToShow > 6) {
                    showLessBtn.style.display = 'block';
                }
                
                renderVideos(videosToShow);
                applyFilter(currentFilter);
            });
            
            showLessBtn.addEventListener('click', function() {
                videosToShow = 6;
                renderVideos(videosToShow);
                applyFilter(currentFilter);
                this.style.display = 'none';
                showMoreBtn.style.display = 'block';
            });
        }
        
        // عرض الجدول
        function renderTable(rowsToShow = 6) {
            const table = document.getElementById('videosTable');
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>#</th>
                        <th>وصف الفيديو</th>
                        <th>رابط تيك توك</th>
                        <th>تقييم جوجل ماب</th>
                        <th>الحالة</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableData.slice(0, rowsToShow).map((item, index) => `
                        <tr>
                            <td class="video-number">${index + 1}</td>
                            <td class="video-desc">${item.description}</td>
                            <td><a href="#" class="video-link"><i class="fab fa-tiktok"></i> شاهد</a></td>
                            <td class="video-rating"><i class="fas fa-star"></i> ${item.rating}</td>
                            <td><span class="video-status ${item.status === 'trending' ? 'status-trending' : 'status-new'}">
                                <i class="fas ${item.status === 'trending' ? 'fa-fire' : 'fa-star'}"></i> 
                                ${item.status === 'trending' ? 'رائج' : 'جديد'}
                            </span></td>
                        </tr>
                    `).join('')}
                </tbody>
            `;
        }
        
        // فلتر للجدول
        function initTableFilter() {
            const filterBtns = document.querySelectorAll('.videos-table-section .filter-btn');
            let currentFilter = 'all';
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    currentFilter = this.getAttribute('data-filter');
                    applyTableFilter(currentFilter);
                });
            });
            
            function applyTableFilter(filter) {
                const rows = document.querySelectorAll('.videos-table tbody tr');
                
                rows.forEach(row => {
                    const status = row.querySelector('.video-status');
                    if (filter === 'all') {
                        row.style.display = '';
                    } else if (filter === 'trending' && status.classList.contains('status-trending')) {
                        row.style.display = '';
                    } else if (filter === 'new' && status.classList.contains('status-new')) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                });
            }
        }
        
        // التحكم في عرض الجدول
        function initTableControls() {
            const showMoreBtn = document.getElementById('showMoreTableBtn');
            const showLessBtn = document.getElementById('showLessTableBtn');
            let currentRows = 6;
            
            showMoreBtn.addEventListener('click', function() {
                currentRows = tableData.length;
                renderTable(currentRows);
                showMoreBtn.style.display = 'none';
                showLessBtn.style.display = 'block';
                initTableFilter();
            });
            
            showLessBtn.addEventListener('click', function() {
                currentRows = 6;
                renderTable(currentRows);
                showMoreBtn.style.display = 'block';
                showLessBtn.style.display = 'none';
                initTableFilter();
            });
        }
        
        // دالة للبحث في الجدول
document.addEventListener("DOMContentLoaded", function () {
    initTableSearch();
});

document.addEventListener("DOMContentLoaded", function () {
    initTableSearch();
});

document.addEventListener("DOMContentLoaded", () => {
    try {
        initTableSearch();
    } catch (err) {
        console.error("❌ حدث خطأ أثناء تهيئة البحث في الجدول:", err);
    }
});

function initTableSearch() {
    const tableSection = document.querySelector('.videos-table-section');
    const filterSection = document.querySelector('.videos-filter');
    const tableBody = document.querySelector('.videos-table tbody');

    // ✅ حماية من العناصر الناقصة
    if (!tableSection) {
        console.warn("⚠️ العنصر .videos-table-section غير موجود.");
        return;
    }
    if (!tableBody) {
        console.warn("⚠️ العنصر .videos-table tbody غير موجود.");
        return;
    }

    //// 🧱 إنشاء مربع البحث
    //const searchInput = document.createElement('input');
    //searchInput.type = 'text';
    //searchInput.placeholder = 'ابحث في الجدول...';
    //searchInput.className = 'search-input';
    //searchInput.style.marginBottom = '20px';
    //searchInput.style.padding = '8px';
    //searchInput.style.width = '100%';
    //searchInput.style.border = '1px solid #ccc';
    //searchInput.style.borderRadius = '8px';

    //// ✅ نحاول وضعه في المكان المناسب، أو نحطه أول عنصر في القسم
    //try {
    //   tableSection.prepend(searchInput);
    //} catch (err) {
    //    console.warn("⚠️ لم يمكن إدراج مربع البحث في مكانه، سيتم وضعه في أعلى الصفحة.");
    //    document.body.prepend(searchInput);
    //}

    //// 🔍 البحث في الجدول
    //searchInput.addEventListener('input', () => {
    //    const searchTerm = searchInput.value.toLowerCase();
    //    const rows = tableBody.querySelectorAll('tr');

    //    rows.forEach(row => {
    //        const text = row.textContent.toLowerCase();
    //        row.style.display = text.includes(searchTerm) ? '' : 'none';
    //    });
    //});
}


        
        // Show More Hashtags
        function initShowMoreHashtags() {
            const showMoreBtn = document.getElementById('showMoreBtn');
            const hashtagsList = document.getElementById('hashtagsList');
            let isExpanded = false;
            
            showMoreBtn.addEventListener('click', function() {
                isExpanded = !isExpanded;
                hashtagsList.classList.toggle('expanded', isExpanded);
                
                if (isExpanded) {
                    this.innerHTML = '<i class="fas fa-chevron-up"></i> عرض أقل';
                } else {
                    this.innerHTML = '<i class="fas fa-chevron-down"></i> عرض المزيد';
                }
            });
        }
        
        // Export Report Functionality
        function initExportReport() {
            const exportBtn = document.querySelector('.export-btn');
            const exportModal = document.getElementById('exportModal');
            const cancelExport = document.getElementById('cancelExport');
            const exportOptions = document.querySelectorAll('.export-option');
            
            exportBtn.addEventListener('click', function() {
                exportModal.classList.add('active');
            });
            
            cancelExport.addEventListener('click', function() {
                exportModal.classList.remove('active');
            });
            
            exportOptions.forEach(option => {
                option.addEventListener('click', function() {
                    const format = this.getAttribute('data-format');
                    exportReport(format);
                    exportModal.classList.remove('active');
                });
            });
            
            // إغلاق النافذة عند النقر خارجها
            exportModal.addEventListener('click', function(e) {
                if (e.target === exportModal) {
                    exportModal.classList.remove('active');
                }
            });
            
            function exportReport(format) {
                const loadingSystem = new LoadingSystem();
                const notificationSystem = new NotificationSystem();
                
                loadingSystem.show(`جاري تصدير التقرير بصيغة ${format}...`);
                
                // محاكاة عملية التصدير
                setTimeout(() => {
                    loadingSystem.hide();
                    notificationSystem.show(`تم تصدير التقرير بنجاح بصيغة ${format.toUpperCase()}`, 'success');
                }, 2000);
            }
        }
        
        // Pagination Functionality
        function initPagination() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const pageInfo = document.querySelector('.page-info');
            
            let currentPage = 1;
            
            prevBtn.addEventListener('click', function() {
                if (currentPage > 1) {
                    currentPage--;
                    updatePagination();
                }
            });
            
            nextBtn.addEventListener('click', function() {
                currentPage++;
                updatePagination();
            });
            
            function updatePagination() {
                pageInfo.textContent = `الصفحة ${currentPage}`;
                
                // تعطيل زر السابق إذا كنا في الصفحة الأولى
                prevBtn.disabled = currentPage === 1;
                
                // محاكاة تغيير المحتوى حسب الصفحة
                console.log(`تم التغيير إلى الصفحة ${currentPage}`);
            }
            
            // تعطيل زر السابق في البداية
            prevBtn.disabled = true;
        }
        
        // GSAP Animations
        function initAnimations() {
            // Register ScrollTrigger plugin
            gsap.registerPlugin(ScrollTrigger);
            
            // Hero stats animation
            gsap.to('.hero-stat', {
                opacity: 1,
                y: 0,
                stagger: 0.2,
                duration: 1,
                ease: "power3.out"
            });
            
            // Stats cards animation
            gsap.to('.stat-card', {
                scrollTrigger: {
                    trigger: '.stats-section',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power3.out"
            });
            
            // Chart cards animation
            gsap.to('.chart-card', {
                scrollTrigger: {
                    trigger: '.charts-section',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                stagger: 0.2,
                duration: 1,
                ease: "power3.out"
            });
            
            // Chart section animation
            gsap.to('.chart-section', {
                scrollTrigger: {
                    trigger: '.chart-section',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out"
            });
            
            // Campaign overview animation
            gsap.to('.overview-content', {
                scrollTrigger: {
                    trigger: '.campaign-overview',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out"
            });
            
            gsap.to('.hashtags-container', {
                scrollTrigger: {
                    trigger: '.campaign-overview',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out"
            });
            
            // Hashtags animation
            gsap.to('.hashtag', {
                scrollTrigger: {
                    trigger: '.hashtags-container',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                scale: 1,
                stagger: 0.1,
                duration: 0.6,
                ease: "back.out(1.7)"
            });
            
            // Video cards animation
            gsap.to('.video-card', {
                scrollTrigger: {
                    trigger: '.top-videos',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                stagger: 0.2,
                duration: 1,
                ease: "power3.out"
            });
            
            // Videos table animation
            gsap.to('.videos-table-section', {
                scrollTrigger: {
                    trigger: '.videos-table-section',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out"
            });
            
            // AI recommendations animation
            gsap.to('.recommendation-item', {
                scrollTrigger: {
                    trigger: '.ai-recommendations',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                x: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "power3.out"
            });
            
            gsap.to('.prediction-item', {
                scrollTrigger: {
                    trigger: '.ai-predictions',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                x: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "power3.out"
            });
            
            // Footer animation
            gsap.to('footer', {
                scrollTrigger: {
                    trigger: 'footer',
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                duration: 1,
                ease: "power3.out"
            });
            
            // Pagination animation
            gsap.to('.pagination-container', {
                scrollTrigger: {
                    trigger: '.pagination-container',
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out"
            });
        }
        
        // Add animated class to elements when they become visible
        function addAnimationClasses() {
            const elements = document.querySelectorAll('.hero-stat, .stat-card, .chart-section, .overview-content, .hashtags-container, .hashtag, .video-card, .video-links, .link-item, .recommendation-item, .prediction-item, footer, .videos-table-section');
            
            elements.forEach(el => {
                if (el.classList.contains('hero-stat') || el.classList.contains('stat-card') || 
                    el.classList.contains('video-card') || el.classList.contains('link-item') ||
                    el.classList.contains('recommendation-item') || el.classList.contains('prediction-item')) {
                    // These will be handled by GSAP
                    return;
                }
                el.classList.add('animated');
            });
        }
        
        // Back to Top Functionality
        function initBackToTop() {
            const backToTopBtn = document.getElementById('backToTop');
            
            window.addEventListener('scroll', function() {
                if (window.pageYOffset > 300) {
                    backToTopBtn.classList.add('show');
                } else {
                    backToTopBtn.classList.remove('show');
                }
            });
            
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        // Progress Bar Functionality
        function initProgressBar() {
            const progressBar = document.getElementById('progressBar');
            
            window.addEventListener('scroll', function() {
                const windowHeight = window.innerHeight;
                const documentHeight = document.documentElement.scrollHeight;
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
                
                progressBar.style.width = scrollPercent + '%';
            });
        }
        
        // Video Search Functionality
        function initVideoSearch() {
            const searchInput = document.getElementById('videoSearch');
            const videoCards = document.querySelectorAll('.video-card');
            
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                
                videoCards.forEach(card => {
                    const title = card.querySelector('.video-title').textContent.toLowerCase();
                    const description = card.querySelector('.video-desc').textContent.toLowerCase();
                    
                    if (title.includes(searchTerm) || description.includes(searchTerm)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        }
        
        

// ✅ تعريف checkForMilestones
function checkForMilestones(views, likes, shares, comments) {
    const celebration = new InlineCelebrationSystem();

    // أول خانة
    const viewsStat = document.querySelector('.hero-stat:nth-child(1)');
    const likesStat = document.querySelector('.hero-stat:nth-child(2)');
    const sharesStat = document.querySelector('.hero-stat:nth-child(3)');
    const commentsStat = document.querySelector('.hero-stat:nth-child(4)');

    if (views > 1_000_000 && viewsStat) celebration.show('views', viewsStat);
    if (likes > 50_000 && likesStat) celebration.show('likes', likesStat);
    if (shares > 10_000 && sharesStat) celebration.show('shares', sharesStat);
    if (comments > 5_000 && commentsStat) celebration.show('comments', commentsStat);
}

// ✅ دالة تنسيق الأرقام
function formatNumber(num) {
    return num.toLocaleString('ar-EG');
}

// ✅ تحديث العدادات الحية
function updateLiveCounters() {
    const viewsCount = document.querySelector('.hero-stat:nth-child(1) .number');
    const likesCount = document.querySelector('.hero-stat:nth-child(2) .number');
    const sharesCount = document.querySelector('.hero-stat:nth-child(3) .number');
    const commentsCount = document.querySelector('.hero-stat:nth-child(4) .number');

    if (!viewsCount) {
        console.warn("⚠️ عناصر العدادات غير موجودة بعد.");
        return;
    }

    // القيم الأولية
    let currentViews = 1466294;
    let currentLikes = 48091;
    let currentShares = 9508;
    let currentComments = 4587;

    // تحديث العرض الأولي
    viewsCount.textContent = formatNumber(currentViews);
    likesCount.textContent = formatNumber(currentLikes);
    sharesCount.textContent = formatNumber(currentShares);
    commentsCount.textContent = formatNumber(currentComments);

    // محاكاة التحديث الحي كل 5 ثواني
    setInterval(() => {
        const randomIncrement = Math.floor(Math.random() * 100) + 1;
        currentViews += randomIncrement;
        currentLikes += Math.floor(randomIncrement / 3);
        currentShares += Math.floor(randomIncrement / 10);
        currentComments += Math.floor(randomIncrement / 15);

        // تحقق من الوصول لمؤشرات جديدة
        checkForMilestones(currentViews, currentLikes, currentShares, currentComments);

        // تحديث العرض
        viewsCount.textContent = formatNumber(currentViews);
        likesCount.textContent = formatNumber(currentLikes);
        sharesCount.textContent = formatNumber(currentShares);
        commentsCount.textContent = formatNumber(currentComments);
    }, 5000);
}

// ✅ تفعيل النظام عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    try {
        const inlineCelebrationSystem = new InlineCelebrationSystem();

        // تشغيل نظام التهاني بعد 3 ثوانٍ
        setTimeout(() => {
            const viewsStat = document.querySelector('.hero-stat:nth-child(1)');
            if (viewsStat) inlineCelebrationSystem.show('views', viewsStat);
        }, 3000);

        // تشغيل العدادات الحية
        updateLiveCounters();
    } catch (err) {
        console.error("❌ خطأ أثناء التشغيل:", err);
    }
});

        
        // تهيئة جميع المكونات عند تحميل الصفحة
        document.addEventListener('DOMContentLoaded', function() {
            // تهيئة السمات أولاً
            initThemes();
            
            // ثم تهيئة الرسوم البيانية
            setTimeout(() => {
                initializeAllCharts();
            }, 100);
            
            // ثم باقي الدوال
            createSocialIconsAnimation();
            createStarsAnimation();
            createParticles();
            
            renderVideos();
            renderTable();
            
            initShowMoreHashtags();
            initExportReport();
            initPagination();
            initAnimations();
            initVideosFilter();
            initTableFilter();
            initTableControls();
            initBackToTop();
            initProgressBar();
            initVideoSearch();
            
            addAnimationClasses();
            updateLiveCounters(); // تشغيل العداد الحي
            initTableSearch(); // إضافة البحث للجدول
        });
//        // تفعيل نظام التهاني
//// ✅ تعريف نظام التهاني لو مش موجود
//if (typeof InlineCelebrationSystem === "undefined") {
//    class InlineCelebrationSystem {
//        show(type, element) {
//            if (!element) return;

//            // حدد الرمز حسب نوع التهنئة
//            const emoji = type === 'views' ? '🎉' : '✨';

//            // أنشئ العنصر المؤثر
//            const span = document.createElement('span');
//            span.textContent = emoji;
//            span.style.position = 'absolute';
//            span.style.fontSize = '2rem';
//            span.style.animation = 'floatUp 1s ease-out';
//            span.style.pointerEvents = 'none';
//            span.style.left = '50%';
//            span.style.top = '50%';
//            span.style.transform = 'translate(-50%, -50%)';
//            span.style.zIndex = '9999';

//            // أضف العنصر مؤقتًا
//            element.style.position = 'relative';
//            element.appendChild(span);

//            // إزالة بعد ثانية
//            setTimeout(() => span.remove(), 1000);
//        }
//    }
//}

// ✅ عند تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function () {
    try {
        // تفعيل نظام التهاني الداخلي
        const inlineCelebrationSystem = new InlineCelebrationSystem();

        // اختبار النظام بعد 3 ثواني
        setTimeout(() => {
            const viewsStat = document.querySelector('.hero-stat:nth-child(1)');
            if (viewsStat) {
                inlineCelebrationSystem.show('views', viewsStat);
            } else {
                console.warn("⚠️ لم يتم العثور على العنصر .hero-stat الأول.");
            }
        }, 3000);
    } catch (err) {
        console.error("❌ حدث خطأ أثناء تشغيل نظام التهاني:", err);
    }
});

// نظام التهاني المليونية مع الفقاعات
class MillionCelebrationSystem {
    constructor() {
        this.celebrationElement = document.getElementById('millionCelebration');
        this.isShowing = false;
        this.timeoutId = null;
    }

    show() {
        if (!this.celebrationElement || this.isShowing) return;
        
        this.isShowing = true;
        this.celebrationElement.classList.add('show');
        
        // إنشاء الفقاعات
        this.createBubbles();
        
        // إخفاء التهنئة بعد 6 ثواني تلقائياً
        this.timeoutId = setTimeout(() => {
            this.hide();
        }, 6000);
    }

    hide() {
        if (!this.celebrationElement) return;
        
        this.celebrationElement.classList.remove('show');
        this.isShowing = false;
        
        // إلغاء المؤقت إذا كان موجوداً
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }

    createBubbles() {
        const statElement = this.celebrationElement.parentElement;
        const bubbleCount = 15;
        
        for (let i = 0; i < bubbleCount; i++) {
            setTimeout(() => {
                this.createBubble(statElement);
            }, i * 200);
        }
    }

    createBubble(container) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        // حجم عشوائي للفقاعة
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 80 + 10;
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.bottom = '0';
        
        // لون شفاف مع تدرج
        const colors = [
            'rgba(255, 215, 0, 0.6)',    // ذهبي
            'rgba(255, 255, 255, 0.8)',  // أبيض
            'rgba(67, 97, 238, 0.5)',    // أزرق
            'rgba(255, 107, 107, 0.5)'   // وردي
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        bubble.style.background = randomColor;
        
        container.appendChild(bubble);
        
        // إزالة الفقاعة بعد انتهاء الأنيميشن
        setTimeout(() => {
            if (bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
        }, 3000);
    }

    // التحقق من الإحصائيات التي وصلت للمليون
    checkForMillion(views, likes, shares, comments) {
        if (views >= 1000000) {
            this.show();
        }
    }
}