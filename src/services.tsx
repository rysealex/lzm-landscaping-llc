import { Hammer, Leaf, Trash2, Droplets, X, TreePine } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CleanupCarousel from './cleanupCarousel';
import './App.css';

// import gallery images
import lawnCare from './gallery/gallery-8.png';
import treeTrimming from './gallery/new-tree-trim.png';
import sprinklerSystemInstallation from './gallery/gallery-6.png';
import hardscaping from './gallery/gallery-23.png';


// services list with details and icons
const servicesList = [
	{ 
		name: 'Lawn Care & Garden Maintenance', 
		icon: <Leaf style={{ width: '150px', height: '150px' }} />,
		desc:
		<p>
      The following is provided if requested along with lawn mowing:
      <br />
      <br />
      <ul>
				<li>Fertilization</li>
				<li>Weed Control</li>
				<li>Mulching</li>
				<li>Patch Regrowth</li>
				<li>Brush Trimming</li>
				<li>Pruning</li>
				<li>And More!</li>
			</ul>
			<br />
    </p>,
    img: lawnCare
	},
	{ 
		name: 'Tree Service & Trimming', 
		icon: <TreePine style={{ width: '150px', height: '150px' }} />,
		desc: 
    <p>
      From specialized maintenance to complete site clearing, we offer a full range of tree services:
      <br />
      <br />
      <ul>
				<li>Winter Prep for Fruit Trees</li>
				<li>Tree Stump Removal</li>
				<li>Branch Removal</li>
				<li>Hauling</li>
			</ul>
			<br />
    </p>,
    img: treeTrimming
	},
	// { 
	// 	name: 'Garden Maintenance', 
	// 	icon: <Leaf style={{ width: '150px', height: '150px' }} />,
	// 	desc: 'Comprehensive garden maintenance services to keep your plants healthy and thriving.',
  //   img: treeTrimming
	// },
	{ 
		name: 'General Cleanups', 
		icon: <Trash2 style={{ width: '150px', height: '150px' }} />,
		desc:
		<p>
      Wanting to clean up your property? We can do general clean ups that will fit your needs.
      <br />
      <br />
      <ul>
				<li>Garden Bed Clean Ups</li>
				<li>Debris Hauling</li>
				<li>Grass Removal</li>
				<li>New Bark or Gravel Spread</li>
			</ul>
			<br />
    </p>,
    img: <CleanupCarousel />
	},
	{ 
		name: 'Hardscaping', 
		icon: <Hammer style={{ width: '150px', height: '150px' }} />,
		desc: 
    <p>
      Build a foundation for your outdoor living space with durable, high-quality stonework designed to last a lifetime:
      <br />
      <br />
      <ul>
				<li>Retaining Walls</li>
				<li>Pavers</li>
				<li>Stone Walkways</li>
				<li>Hardscape Renovations</li>
			</ul>
			<br />
    </p>,
    img: hardscaping
	},
	{ 
		name: 'Sprinkler System Installation', 
		icon: <Droplets style={{ width: '150px', height: '150px' }} />,
		desc:
		<p>
      Ensure your lawn stays green and healthy with our full-service irrigation solutions and water-saving upgrades:
      <br />
      <br />
      <ul>
				<li>Installing Whole New System</li>
				<li>Fix-up Existing System</li>
				<li>Drip System for Garden Plants</li>
				<li>New Timer Replacements</li>
				<li>And More!</li>
			</ul>
			<br />
    </p>,
    img: sprinklerSystemInstallation
	},
	// { 
	// 	name: 'Paver Installation', 
	// 	icon: <BrickWall style={{ width: '150px', height: '150px' }} />,
	// 	desc:
  //   <p>
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     <br />
  //     <br />
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //     Expert paver installation services to create beautiful and durable outdoor surfaces.
  //   </p>,
  //   img: paverInstallation
	// },
	// { 
	// 	name: 'Painting', 
	// 	icon: <PaintBucket style={{ width: '150px', height: '150px' }} />,
	// 	desc:
  //   <p>
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     <br />
  //     <br />
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //     Professional painting services to enhance the beauty of your home.
  //   </p>,
  //   img: painting
	// },
];

interface ServicesProps {
  selectedService: string | null;
  setSelectedService: (service: string | null) => void;
}

function Services({ selectedService, setSelectedService }: ServicesProps) {

  // helper function to get the current service details
  const navigate = useNavigate();
  const currentService = servicesList.find(service => service.name === selectedService);

	useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedService]);

  // handle the click to contact section
  const handleLinkScroll = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();

    // disable the selected service
    setSelectedService(null);
    
    const section = document.getElementById(sectionId);
    // const navHeight = scrolled ? 70 : 150; // adjust based on scroll state
    const navHeight = 70; // fixed height for simplicity

    if (section) {
      const yOffset = -navHeight;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth'});
    }
  };

  return (
		<div className='services-container'>
			<div className='services-header'>
				<h1>Our Services</h1>
				<p>We offer a wide range of landscaping services to meet your needs.</p>
			</div>
			<div className='services-list' id='services-list-top'>
				<div className='service-item' onClick={() => setSelectedService('Lawn Care & Garden Maintenance')}>
					<div className='service-icon'>
						{servicesList[0].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[0].name}
						</h3>
						{/* <p className='service-description'>
							{servicesList[0].desc}
						</p> */}
					</div>
				</div>
				<div className='service-item' onClick={() => setSelectedService('Tree Service & Trimming')}>
					<div className='service-icon'>
						{servicesList[1].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[1].name}
						</h3>
						{/* <p className='service-description'>
							{servicesList[1].desc}
						</p> */}
					</div>
				</div>
				{/* <div className='service-item' onClick={() => setSelectedService('Garden Maintenance')}>
					<div className='service-icon'>
						{servicesList[2].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[2].name}
						</h3>
					</div>
				</div> */}
				<div className='service-item' onClick={() => setSelectedService('General Cleanups')}>
					<div className='service-icon'>
						{servicesList[2].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[2].name}
						</h3>
						{/* <p className='service-description'>
							{servicesList[3].desc}
						</p> */}
					</div>
				</div>
			</div>
			<div className='services-list'>
				<div className='service-item' onClick={() => setSelectedService('Hardscaping')}>
					<div className='service-icon'>
						{servicesList[3].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[3].name}
						</h3>
						{/* <p className='service-description'>
							{servicesList[4].desc}
						</p> */}
					</div>
				</div>
				<div className='service-item' onClick={() => setSelectedService('Sprinkler System Installation')}>
					<div className='service-icon'>
						{servicesList[4].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[4].name}
						</h3>
						{/* <p className='service-description'>
							{servicesList[5].desc}
						</p> */}
					</div>
				</div>
				{/* <div className='service-item' onClick={() => setSelectedService('Paver Installation')}>
					<div className='service-icon'>
						{servicesList[5].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[5].name}
						</h3>
						<p className='service-description'>
							{servicesList[6].desc}
						</p>
					</div>
				</div>
				<div className='service-item' onClick={() => setSelectedService('Painting')}>
					<div className='service-icon'>
						{servicesList[6].icon}
					</div>
					<div className='service-content'>
						<h3 className='service-name'>
							{servicesList[6].name}
						</h3>
						<p className='service-description'>
							{servicesList[7].desc}
						</p>
					</div>
				</div> */}
			</div>
			{/* <div className='view-all-services'>
				<button>View All Services</button>
			</div> */}

			{/* Modal for service details */}
			{/* UPDATED MODAL STRUCTURE */}
      {currentService && (
        <div className='service-modal' onClick={() => setSelectedService(null)}>
         <div 
            // className={`service-modal-content ${isImageOnRight ? 'reverse-layout' : ''}`}
						className='service-modal-content'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='close-button' onClick={() => setSelectedService(null)}>
              <X />
            </div>
            {currentService.img && (
              <div className='modal-image-wrapper'>
                {typeof currentService.img === 'string' ? (
									<img 
										src={currentService.img} 
										alt={`${currentService.name} project in Gig Harbor and Tacoma WA by LZM Landscaping LLC`} 
										className='modal-service-image'
										loading="lazy"
										decoding="async"
									/>
								) : (
									/* This renders the CleanupCarousel component directly */
									<div className="modal-carousel-container">
										{currentService.img}
									</div>
								)}
              </div>
            )}
            <div className='modal-text-content'>
              <h2>{currentService.name}</h2>
              {/* Use the service description */}
              {currentService.desc}
              <button
                className='submit-button'
                id='home-button'
                onClick={() => {
                  setSelectedService(null);
                  navigate('/contact');
                }}
              >
                Contact Us Today!
              </button>
            </div>
          </div>
        </div>
      )}
		</div>
	);
};

export default Services;