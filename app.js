/* -------------------------------------------------------------
   UTILITY DESIGN PORTFOLIO - LOGIC & INTERACTION
   Madhan Mohan Pandi
   Primary Focus: SPIDAcalc, Pole Loading, AutoCAD, Revit MEP
   Theme: White & Blue
------------------------------------------------------------- */

// Safety fallback: force reveal website after 1.5 seconds maximum to prevent any stuck loader
setTimeout(() => {
  const preloader = document.getElementById('page-preloader');
  if (preloader && !preloader.classList.contains('fade-out')) {
    preloader.classList.add('fade-out');
    document.body.classList.remove('preloader-active');
  }
}, 1500);

const initApp = () => {

  /* -----------------------------------------------------------
     0. PAGE PRELOADER ENGINE
  ----------------------------------------------------------- */
  const preloader = document.getElementById('page-preloader');
  const preloaderFill = document.getElementById('preloader-fill');
  const preloaderStatus = document.getElementById('preloader-status');
  
  if (preloader && preloaderFill && preloaderStatus) {
    let currentProgress = 0;
    let targetProgress = 20;
    
    // Smooth progress tick
    const progressInterval = setInterval(() => {
      if (currentProgress < targetProgress) {
        currentProgress += 1;
        preloaderFill.style.width = `${currentProgress}%`;
        
        if (currentProgress === 40) {
          preloaderStatus.innerText = "LOADING ENGINEERING PORTFOLIO...";
        } else if (currentProgress === 75) {
          preloaderStatus.innerText = "CONFIGURING COORDINATES LAYOUTS...";
        }
      }
    }, 15);
    
    // Boost progress on intermediate stages
    setTimeout(() => { targetProgress = 60; }, 300);
    setTimeout(() => { targetProgress = 85; }, 600);
    
    const triggerComplete = () => {
      targetProgress = 100;
      
      // Once progress bar hits 100%, trigger system reveal
      const checkComplete = setInterval(() => {
        if (currentProgress >= 100) {
          clearInterval(checkComplete);
          clearInterval(progressInterval);
          
          preloaderStatus.innerText = "SYSTEMS GO";
          
          setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.classList.remove('preloader-active');
          }, 300);
        }
      }, 50);
    };

    if (document.readyState !== 'loading') {
      triggerComplete();
    } else {
      window.addEventListener('load', triggerComplete);
    }
  }

  /* -----------------------------------------------------------
     1. SCROLL ACTIONS (HEADER PROGRESS & REVEALS)
  ----------------------------------------------------------- */
  const header = document.getElementById('main-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  
  // Track scroll for progress bar and sticky header
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollY / docHeight) * 100;
    
    progressBar.style.width = `${progress}%`;
    
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Dynamic Navigation Highlighting
    highlightActiveNavLink();
  });

  const navLinks = document.querySelectorAll('#navbar a, .mobile-nav-overlay a');
  const sections = document.querySelectorAll('section');

  function highlightActiveNavLink() {
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 120; // offset

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  /* -----------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
  ----------------------------------------------------------- */
  const menuToggle = document.querySelector('.mobile-nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
    
    // Animate bars
    const bars = menuToggle.querySelectorAll('.bar');
    if (menuToggle.classList.contains('active')) {
      bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      menuToggle.classList.remove('active');
      const bars = menuToggle.querySelectorAll('.bar');
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    });
  });


  /* -----------------------------------------------------------
     3. SPOTLIGHT NAVBAR ENGINE
  ----------------------------------------------------------- */
  const spotlightNav = document.getElementById('navbar');
  
  if (spotlightNav) {
    let spotlightX = 0;
    let targetSpotlightX = 0;
    let ambienceX = 0;
    let targetAmbienceX = 0;
    
    let isHovering = false;
    
    // Animation loop (lerp)
    function animateNav() {
      // Lerp spotlight
      if (!isHovering) {
        // Return to active link center
        const activeLink = spotlightNav.querySelector('.spotlight-nav-link.active');
        if (activeLink) {
          const navRect = spotlightNav.getBoundingClientRect();
          const linkRect = activeLink.getBoundingClientRect();
          targetSpotlightX = linkRect.left - navRect.left + linkRect.width / 2;
        }
      }
      
      // Interpolate values for smooth spring-like ease
      spotlightX += (targetSpotlightX - spotlightX) * 0.15;
      
      const activeLink = spotlightNav.querySelector('.spotlight-nav-link.active');
      if (activeLink) {
        const navRect = spotlightNav.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        targetAmbienceX = linkRect.left - navRect.left + linkRect.width / 2;
      }
      ambienceX += (targetAmbienceX - ambienceX) * 0.15;
      
      // Set CSS variables
      spotlightNav.style.setProperty('--spotlight-x', `${spotlightX}px`);
      spotlightNav.style.setProperty('--ambience-x', `${ambienceX}px`);
      
      requestAnimationFrame(animateNav);
    }
    
    // Bind mouse events
    spotlightNav.addEventListener('mousemove', (e) => {
      isHovering = true;
      const rect = spotlightNav.getBoundingClientRect();
      targetSpotlightX = e.clientX - rect.left;
    });
    
    spotlightNav.addEventListener('mouseleave', () => {
      isHovering = false;
    });
    
    // Start animation loop
    animateNav();
  }


  /* -----------------------------------------------------------
     4. SPIDAcalc WORKFLOW & SIMULATOR
  ----------------------------------------------------------- */
  const steps = document.querySelectorAll('.flowchart-step');
  
  steps.forEach(step => {
    step.addEventListener('click', () => {
      steps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');
    });
  });

  // Simulator values
  let cableLoadCount = 5;
  let windSpeedPSF = 4.0; // NESC Heavy Wind Pressure
  let poleStress = 42.8;

  const btnIncrease = document.getElementById('btn-increase-load');
  const btnReset = document.getElementById('btn-reset-sim');
  const simLoadText = document.getElementById('sim-l-val');
  const simMomentText = document.getElementById('sim-m-val');
  const simStressFill = document.getElementById('sim-stress-fill');
  const simStressNum = document.getElementById('sim-stress-num');

  // SVG internal elements to edit visually
  const simForce1 = document.getElementById('sim-force-1');
  const simForce2 = document.getElementById('sim-force-2');

  if (btnIncrease && btnReset) {
    btnIncrease.addEventListener('click', () => {
      if (cableLoadCount < 9) {
        cableLoadCount += 1;
        // recalculate moments and stress
        if (cableLoadCount === 6) {
          poleStress = 68.2;
          simMomentText.innerText = "38.5 k-ft";
        } else if (cableLoadCount === 7) {
          poleStress = 87.4;
          simMomentText.innerText = "48.1 k-ft";
        } else if (cableLoadCount === 8) {
          poleStress = 112.5; // Overloaded!
          simMomentText.innerText = "61.3 k-ft";
        }
        
        // Update SVG force lines thickness to show visual stress
        if (simForce1 && simForce2) {
          simForce1.setAttribute('stroke-width', `${cableLoadCount - 3}`);
          simForce2.setAttribute('stroke-width', `${cableLoadCount - 4}`);
        }
        
        updateSimUI();
      } else {
        alert("Simulator Limit: Maximum load configuration reached. Structure is in FAILURE warning.");
      }
    });

    btnReset.addEventListener('click', () => {
      cableLoadCount = 5;
      poleStress = 42.8;
      simMomentText.innerText = "28.4 k-ft";
      
      if (simForce1 && simForce2) {
        simForce1.setAttribute('stroke-width', "1.5");
        simForce2.setAttribute('stroke-width', "1.5");
      }
      
      updateSimUI();
    });
  }

  function updateSimUI() {
    simLoadText.innerText = `${cableLoadCount} CABLES`;
    simStressFill.style.width = `${Math.min(poleStress, 100)}%`;
    simStressNum.innerText = `${poleStress}%`;
    
    if (poleStress > 100) {
      simStressNum.className = "text-blue-dark";
      simStressFill.style.backgroundColor = "var(--color-blue-dark)";
      simStressNum.innerHTML = `${poleStress}% - OVERLOAD`;
    } else if (poleStress > 75) {
      simStressNum.className = "text-blue-dark";
      simStressFill.style.backgroundColor = "var(--color-blue-dark)";
      simStressNum.innerHTML = `${poleStress}% - WARNING`;
    } else {
      simStressNum.className = "text-blue";
      simStressFill.style.backgroundColor = "var(--color-blue)";
      simStressNum.innerHTML = `${poleStress}% - PASS`;
    }
  }


  /* -----------------------------------------------------------
     5. CASE STUDY DATA & MODAL ENGINE
  ----------------------------------------------------------- */
  const modal = document.getElementById('case-study-modal');
  const modalTitle = document.getElementById('modal-project-title');
  const modalBody = document.getElementById('modal-project-body');
  const closeModalBtn = document.getElementById('close-modal');

  const caseStudies = {
    "resume-1": {
      title: "Three-Phase Solar PV System with UPQC",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Design and simulate a power-quality conditioning configuration integrating 3-phase Solar Photo-Voltaic (PV) power generation with a Unified Power Quality Conditioner (UPQC).</p>
        
        <h3>CHALLENGE</h3>
        <p>Voltage fluctuations, sags, swells, and current harmonics degrade power quality in utility distribution grids when integrating intermittent solar PV. The system requires dynamic sag/swell compensation and harmonic suppression to keep the supply voltage sinusoidal and clean.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Solar PV Array:</strong> Optimized using Incremental Conductance (INC) MPPT algorithm.</li>
          <li><strong>Power Conditioning:</strong> Series active filter (for voltage sag/swell compensation) and Shunt active filter (for harmonic mitigation).</li>
          <li><strong>System Parameters:</strong> 3-phase source grid connections, non-linear load injection.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>MATLAB / Simulink Power Systems Simulation Toolkit</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Developed dynamic electrical models in Simulink representing the solar cell grid, INC MPPT tracker controller, and DC-link capacitor. Configured the dual control system for the series and shunt voltage-source inverters. Tuned PI controllers to dynamically track reactive current references and compensate grid voltage deviations within milliseconds.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Simulink circuit block diagrams, grid voltage sag compensation waveforms charts, current Total Harmonic Distortion (THD) analysis graphs showing reduction below 5% limits.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Verified that the current THD at the Point of Common Coupling (PCC) aligns with IEEE 519 standard limits (under 5% distortion bounds).</p>
        
        <h3>KEY LEARNING</h3>
        <p>Mastered power quality conditioner topologies, closed-loop voltage control loops, INC algorithm coding, and MATLAB-based power electronics simulations.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>B.Tech Final Year Academic Project (2024)</strong></p>
      `
    },
    "resume-2": {
      title: "IoT-Based Home Automation System",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Design a smart home monitoring and appliances control network utilizing low-cost NodeMCU microcontrollers and Blynk IoT cloud services.</p>
        
        <h3>CHALLENGE</h3>
        <p>Integrating different analog sensors (temperature, humidity, motion) and digital relay switches into a single microcontroller unit without thread blockages or connection drops from Wi-Fi routers.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Processor:</strong> NodeMCU ESP8266 Wi-Fi enabled microcontroller.</li>
          <li><strong>Sensors:</strong> DHT11 Temperature & Humidity sensor, PIR Motion sensor.</li>
          <li><strong>Actuators:</strong> 4-Channel 5V Relay board (controlling 230V AC home loads).</li>
          <li><strong>Platform:</strong> Blynk IoT Dashboard & Android Mobile App.</li>
        </ul>
        
        <h3>SOFTWARE & TOOLS</h3>
        <p><strong>Arduino IDE, C++, Blynk Cloud API</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Programmed the NodeMCU module in C++ using non-blocking timers to sample sensor values. Established connection protocols to Blynk IoT servers via Wi-Fi. Designed the mobile app control panel interface linking virtual pins to physical relay terminals. Built security routines to auto-isolate relays upon sensor limits overflow.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Physical prototype, wiring schematic drawings, mobile dashboard interfaces layout, and complete open-source source code.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Tested network latency under varying Wi-Fi signal strengths. Verified that relay switching occurs within 200ms of app interaction and checked thermal loads thresholds.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Gained hands-on experience in microcontroller programming, IoT data protocols (HTTP/MQTT wrapper), sensor calibration, and safe high-voltage AC relay switching designs.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Personal Practice Project (2023)</strong></p>
      `
    },
    "resume-3": {
      title: "WiFi-Controlled Robot (Technical Fest Winner)",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Build a wireless-controlled robotic vehicle using an ESP8266 Wi-Fi module and custom socket server controls for technical competition showcase.</p>
        
        <h3>CHALLENGE</h3>
        <p>Ensuring real-time motor control and direction changes without transmission delays. Creating a stable local Wi-Fi access point hosted on the robot to allow control without external network dependencies.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Microcontroller:</strong> NodeMCU ESP8266 (configured as Local Access Point).</li>
          <li><strong>Motor Driver:</strong> L298N H-Bridge Dual DC Motor Driver.</li>
          <li><strong>Power Supply:</strong> 12V Li-ion battery pack.</li>
          <li><strong>Interface:</strong> Custom local HTML/JS Web Controller hosted on the ESP8266.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>Arduino IDE (C++ compiler), HTML/CSS/JS (Web controls)</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Designed the mechanical chassis and electrical circuit layouts. Wrote an ESP8266 webserver sketch that serves an interactive web interface with control buttons (Forward, Backward, Left, Right, Stop). Integrated Javascript event handlers sending HTTP requests on button hold to regulate motor outputs via PWM (Pulse Width Modulation).</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Robotic vehicle assembly, circuit schematics, custom embedded web page source code, and motor logic control charts.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Confirmed maximum wireless range limits (approx. 50 meters line-of-sight) and verified instant braking performance.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Learned how to construct local access points, handle embedded webservers, utilize H-Bridge PWM speed regulations, and debug motor driver circuit loads.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Technical Competition Winner - 1st Place (2023)</strong></p>
      `
    },
    "autocad-1": {
      title: "Overhead Utility CAD Design Package",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Prepare a comprehensive construction-ready 2D CAD design package representing distribution utility routing and pole installation coordinates.</p>
        
        <h3>CHALLENGE</h3>
        <p>Structuring multiple data views (Utility plans, schedules, legend details, dimension callouts) into uniform, scale-plotted engineering layout sheets without drawing overlaps.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Geospatial Data:</strong> GPS coordinates, span distances, line angles.</li>
          <li><strong>Utility Specs:</strong> Pole numbers, conductor specifications, equipment placements.</li>
          <li><strong>Standard Sheets:</strong> Drawing frame boundaries, standard blocks, title logs.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>AutoCAD Utility Design Suite</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Designed plan views sheets using organized layers standards (Primary, Telecom, Details, Dimensions). Plotted structural assets using precise geometric constraints. Configured sheet layout viewports using standard engineer scales (1" = 40'). Built title blocks with attributes linking layout scales, drawing sheets IDs, and project summaries.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Full 2-sheet CAD design package containing overhead distribution routes plan, pole schedule block details, and symbol details sheet.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Executed quality checking list for CAD standards: verified layer properties, scale limits, text height readability (minimum 3/32" height for sheets notes), and correct symbols definitions.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Applied technical drafting rules for sheet templates configuration, xref integrations, blocks scaling, and coordinates tracking log files.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Practice Project / Technical Demonstration</strong></p>
      `
    },
    "autocad-2": {
      title: "Electrical DB & IT Rack Layout Drawing",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Prepare exact 2D AutoCAD construction layouts for Electrical Distribution Boards (DB) and IT hardware server racks within commercial equipment rooms.</p>
        
        <h3>CHALLENGE</h3>
        <p>Ensuring cable connection spaces, wall clearances, ventilation spacing, and equipment footprints conform to building codes and standards inside tight floor grid boundaries.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Architectural Bounds:</strong> Electrical room floor plans and interior wall dimensions.</li>
          <li><strong>Equipment Specs:</strong> Panelboards dimensions, IT server racks unit sizes (RU), conduit entry ports.</li>
          <li><strong>Standard Details:</strong> Front clearance envelopes, safety labels boundaries.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>AutoCAD</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Drafted detailed scale drawings of electrical panels, switchboard boundaries, and IT equipment layouts. Designed cable tray and wire routing coordination lines. Configured layer filters to differentiate between structural grids, low-voltage power, and telecom cabling. Plotted elevations showing vertical rack space layouts.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Electrical Room layout sheets, including DB panelboards placement drawings, IT server rack elevation detail sheets, and structural wiring pathways charts.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Checked code compliance: confirmed a minimum 3.0 ft front clearance zone is preserved in front of all distribution board panels according to safety codes.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Gained practical experience with commercial architectural coordination, layout scaling, layer systems, and drafting standard equipment footprints.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Contract Design Experience Project (2024)</strong></p>
      `
    },
    "autocad-3": {
      title: "ELV & Fire Detection Layout Sheet",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Prepare ELV schematic layouts and Fire Detection (FD) device placements for commercial building projects.</p>
        
        <h3>CHALLENGE</h3>
        <p>Mapping detector coverage zones and alarm wiring loops without exceeding loop current capacities or signal attenuation limits.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Architectural Floor Plans:</strong> Room boundaries, ceiling heights, zone partitions.</li>
          <li><strong>FD System Specs:</strong> FACP control panel ratings, smoke detector coverage radii, call point locations.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>AutoCAD 2D</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Positioned smoke detectors, heat sensors, and manual call points according to fire safety codes. Routed ELV conduit paths and prepared schematic loop diagrams.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>ELV / FD layout drawing sheets with device symbol legends and cable schedules.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Cross-referenced device spacing against standard fire code requirements.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Learned how to coordinate device placements on reflected ceiling plans, prepare wiring loops risers, and read electrical submittal standards.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Professional Engineering CAD Package</strong></p>
      `
    },
    "revit-1": {
      title: "Electrical Equipment & Conduit BIM Model",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Coordinate electrical equipment, cable trays, and conduit layouts in a 3D BIM workspace to produce coordinated sheet packages.</p>
        
        <h3>CHALLENGE</h3>
        <p>Preventing physical spatial interference (clashes) between heavy structural steel grids, mechanical duct systems, and electrical cable trays routing.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Architectural Files:</strong> Structural coordinate grids, building walls, elevations.</li>
          <li><strong>Electrical Schedule:</strong> Switchboard dimensions, panels clearances, cable tray dimensions.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>Revit MEP</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Imported architectural building blocks models. Modeled 3D structures for main switchgear panels, distribution panels, cable trays routes, and heavy circuit conduit. Configured parameters tables and electrical connectivity paths. Executed clash evaluation scans to fix geometric interference checks.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Coordinated Revit electrical sheets package including 3D isometric layout section, floor conduit layouts plan view, switchboard panel schedule chart, material catalog parameters sheet.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Verified clearance spaces in front of electrical panel boards meet NEC Article 110 requirements. Generated coordinate spreadsheets confirming alignment with structural columns lines.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Learned coordinate modeling principles in Revit, parameter schedule generation, system routing configurations, and multidisciplinary coordination workflows.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Revit MEP BIM Engineering Model</strong></p>
      `
    },
    "revit-2": {
      title: "Commercial Lighting & Power Systems BIM Model",
      content: `
        <h3>PROJECT OVERVIEW</h3>
        <p><strong>Objective:</strong> Develop a 3D BIM model for commercial building lighting and power distribution systems in Revit MEP.</p>
        
        <h3>CHALLENGE</h3>
        <p>Balancing electrical circuit loads across panelboard phases while maintaining proper fixture spacing and wire routing.</p>
        
        <h3>INPUT DATA</h3>
        <ul class="modal-bullet-list">
          <li><strong>Reflected Ceiling Plans:</strong> Ceiling grid coordinates, fixture types, lux requirements.</li>
          <li><strong>Power Loads:</strong> Receptacle locations, dedicated equipment loads, panelboard schedules.</li>
        </ul>
        
        <h3>SOFTWARE</h3>
        <p><strong>Revit MEP</strong></p>
        
        <h3>ENGINEERING PROCESS</h3>
        <p>Placed lighting families on ceiling planes, created electrical circuits, assigned switches and panelboards, and generated automated load schedules.</p>
        
        <h3>DESIGN OUTPUT</h3>
        <p>Complete Revit lighting and power plans with panel schedules and single-line diagrams.</p>
        
        <h3>QUALITY CHECK</h3>
        <p>Verified load balance across panel phases and executed clash detection against HVAC ductwork.</p>
        
        <h3>KEY LEARNING</h3>
        <p>Applied lighting calculation parameters, learned panelboard phase balancing, and created schedules linking families parameters.</p>
        
        <h3>PROJECT STATUS</h3>
        <p class="text-blue"><strong>Revit MEP BIM Engineering Model</strong></p>
      `
    }
  };

  // Open Case Study Modal
  const openCaseStudyButtons = document.querySelectorAll('.open-case-study');
  
  openCaseStudyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = e.currentTarget.closest('.project-card');
      const projectId = card.getAttribute('data-project');
      
      if (caseStudies[projectId]) {
        modalTitle.innerText = caseStudies[projectId].title;
        modalBody.innerHTML = caseStudies[projectId].content;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  // Modal Close Actions
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scroll
  }

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });


  /* -----------------------------------------------------------
     6. AUTOCAD GALLERY LIGHTBOX (ZOOM DRAWINGS)
  ----------------------------------------------------------- */
  const lightbox = document.getElementById('drawing-lightbox');
  const lightboxContainer = document.getElementById('lightbox-svg-container');
  const lightboxCaption = document.getElementById('lightbox-caption-text');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  const zoomTriggers = document.querySelectorAll('.zoom-trigger, .drawing-preview');

  zoomTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = e.currentTarget.closest('.drawing-card');
      const drawingId = card.getAttribute('data-drawing');
      const imgPreview = card.querySelector('.drawing-preview img');
      const svgPreview = card.querySelector('.drawing-preview svg');
      const titleText = card.querySelector('.drawing-info h4').innerText;
      const descText = card.querySelector('.drawing-info p').innerText;

      lightboxContainer.innerHTML = '';
      if (imgPreview) {
        const imgClone = imgPreview.cloneNode(true);
        imgClone.style.maxWidth = '90vw';
        imgClone.style.maxHeight = '75vh';
        imgClone.style.objectFit = 'contain';
        imgClone.style.borderRadius = '8px';
        lightboxContainer.appendChild(imgClone);
      } else if (svgPreview) {
        const svgClone = svgPreview.cloneNode(true);
        svgClone.setAttribute('width', '100%');
        svgClone.setAttribute('height', '100%');
        lightboxContainer.appendChild(svgClone);
      }

      lightboxCaption.innerHTML = `<strong>${titleText}</strong> - ${descText}`;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });


  /* -----------------------------------------------------------
     7. CONTACT FORM VALIDATOR & TOAST SUCCESS
  ----------------------------------------------------------- */
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple verification
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-msg').value.trim();

    if (!name || !email || !message) {
      formStatus.innerText = "Error: Please fill in all required fields.";
      formStatus.className = "font-mono text-blue-dark";
      return;
    }

    // Success State
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.innerText = "SENDING...";
    submitBtn.disabled = true;

    // Simulate server post
    setTimeout(() => {
      submitBtn.innerText = "SENT SUCCESSFULLY!";
      submitBtn.style.backgroundColor = "var(--color-blue-dark)";
      submitBtn.style.borderColor = "var(--color-blue-dark)";
      
      formStatus.innerText = "Success: Your message has been sent to Madhan Mohan Pandi. Thank you!";
      formStatus.className = "font-mono text-blue";

      // Reset form
      contactForm.reset();

      setTimeout(() => {
        submitBtn.innerText = "SEND MESSAGE";
        submitBtn.disabled = false;
        submitBtn.style.backgroundColor = "";
        submitBtn.style.borderColor = "";
        formStatus.innerText = "";
      }, 4000);

    }, 1500);
  });


  /* -----------------------------------------------------------
     8. RESUME FULL VIEW POPUP ACTION
  ----------------------------------------------------------- */
  const btnViewResume = document.getElementById('btn-view-resume-full');
  if (btnViewResume) {
    btnViewResume.addEventListener('click', () => {
      // Open resume mock in modal view
      modalTitle.innerText = "Full Engineering Resume Summary";
      modalBody.innerHTML = `
        <h3>MADHAN MOHAN PANDI</h3>
        <p class="font-mono text-blue">Electrical Design Engineer | Utility Design | AutoCAD | SPIDAcalc | Revit MEP</p>
        <p><strong>Email:</strong> madhanmohan020@gmail.com | <strong>Phone:</strong> +91-8328489345 | <strong>Location:</strong> Hyderabad, India</p>
        <p><strong>LinkedIn:</strong> linkedin.com/in/madhanmohanpandi | <strong>GitHub:</strong> github.com/madhanmohan020</p>
        
        <h3>PROFESSIONAL SUMMARY</h3>
        <p>Electrical & Electronics Engineering graduate with hands-on experience in AutoCAD electrical/ELV drafting, utility design support, pole loading analysis and engineering documentation. Experience includes SPIDAcalc-based pole loading workflows, DB layouts, IT rack layouts, ELV/FD layouts, O&M documentation and technical submittals. Working knowledge of Revit MEP and EPLAN, with supporting experience in MATLAB/Simulink and embedded/IoT systems. Seeking Electrical Design, Utility Design, CAD or MEP engineering roles.</p>
        
        <h3>PROFESSIONAL EXPERIENCE</h3>
        <p><strong>Technical Associate &ndash; Pole Loading Analysis</strong> | Ekyube (Jan 2026 &ndash; Present | Hyderabad, India)</p>
        <ul class="modal-bullet-list">
          <li>Work on pole loading analysis and utility engineering workflows using SPIDAcalc.</li>
          <li>Model pole configurations, conductors, attachments, spans and loading conditions for overhead utility structures.</li>
          <li>Review structural loading outputs, clearances, safety factors and design inputs for engineering packages.</li>
          <li>Support utility design documentation, package review, drawing updates and engineering data checks.</li>
        </ul>
        
        <p><strong>AutoCAD Design Engineer &ndash; Contract</strong> | Project-Based / Contract (Oct 2025 &ndash; Jan 2026 | India)</p>
        <ul class="modal-bullet-list">
          <li>Prepared AutoCAD drawings for Electrical DB layouts, IT rack layouts and ELV/FD layouts.</li>
          <li>Supported senior electrical/ELV designers with drawing revisions, annotations, layouts and technical documentation.</li>
          <li>Assisted with O&M manuals, technical submittals and product-related documentation.</li>
        </ul>

        <p><strong>Embedded Systems Intern</strong> | SkillDzire (Jan 2024 &ndash; Mar 2024 | India)</p>
        <ul class="modal-bullet-list">
          <li>Worked on IoT-based energy management and embedded-system applications.</li>
          <li>Developed microcontroller programming and sensor integration for practical hardware projects.</li>
        </ul>

        <h3>TECHNICAL SKILLS</h3>
        <div class="modal-grid-2">
          <div>
            <p><strong>Utility Engineering & CAD:</strong></p>
            <ul class="modal-bullet-list">
              <li>SPIDAcalc, Pole Loading Analysis, Overhead Utility Design</li>
              <li>AutoCAD, 2D Drafting, Electrical DB Layouts</li>
              <li>IT Rack Layouts, ELV / FD Layouts, CAD Standards</li>
            </ul>
          </div>
          <div>
            <p><strong>BIM, Software & Embedded:</strong></p>
            <ul class="modal-bullet-list">
              <li>Revit MEP, EPLAN, MATLAB / Simulink, Excel</li>
              <li>Embedded C, C, Arduino, ESP8266, ESP32, NodeMCU</li>
              <li>Sensors, IoT, Wi-Fi Communication</li>
            </ul>
          </div>
        </div>

        <h3>EDUCATION</h3>
        <ul class="modal-bullet-list">
          <li><strong>B.Tech &ndash; Electrical & Electronics Engineering:</strong> RISE Krishna Sai Prakasam Group (2020&ndash;2024) | CGPA: 6.5</li>
          <li><strong>Intermediate &ndash; MPC:</strong> Sri Prathibha Junior College (2018&ndash;2020) | GPA: 6.0</li>
          <li><strong>SSC:</strong> Z.P.H. School (2017&ndash;2018) | GPA: 8.8</li>
        </ul>

        <h3>TRAINING & CERTIFICATIONS</h3>
        <ul class="modal-bullet-list">
          <li>NPTEL &ndash; Embedded Systems & IoT | Solar Workshop &ndash; VIT Chennai</li>
          <li>Arduino Programming Workshop | AutoCAD / Electrical CAD Training</li>
          <li>AWS Cloud Virtual Internship | Palo Alto Cybersecurity Virtual Internship</li>
        </ul>

        <h3>ACHIEVEMENTS</h3>
        <ul class="modal-bullet-list">
          <li>1st Place Winner &ndash; WiFi-Controlled Robot at Technical Fest.</li>
          <li>Applied INC MPPT concepts in renewable-energy project work.</li>
        </ul>
      `;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }


  /* -----------------------------------------------------------
     9. CUSTOM CURSOR & HOVER INTERACTOR
  ----------------------------------------------------------- */
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  
  if (cursor && follower) {
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instantly position the center dot
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    });
    
    // Lerp loop for smooth trailing follower
    function updateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      
      follower.style.left = `${followerX}px`;
      follower.style.top = `${followerY}px`;
      
      requestAnimationFrame(updateFollower);
    }
    updateFollower();
    
    // Detect hovers on interactive items
    const interactives = document.querySelectorAll('a, button, .project-card, .drawing-card, .spida-feature-card, .pole-brief-card, .timeline-content, .social-badge-circle, input, textarea, select');
    
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
      });
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
