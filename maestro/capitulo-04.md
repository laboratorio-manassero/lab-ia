# Capítulo 4: Operador Multiplicador de Riemann y Simetría Espectral en la Línea Crítica

## 4.1 El Operador Multiplicador de Riemann $\Xi$
Sea $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función $\xi$ de Riemann completada, la cual es entera de orden $1$. Definimos el operador multiplicador $\Xi: \mathcal{D}(\Xi) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ en el dominio espectral de Mellin mediante:
$$\Xi \psi(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right) \psi(\gamma),$$
con dominio denso $\mathcal{D}(\Xi) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \xi\left(\frac{1}{2} + i\gamma\right) \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}$.

### Lema 4.1 (Simetría Hermítica del Multiplicador sobre la Línea Crítica)
El operador $\Xi$ es denso-definido, cerrado y autoadjunto en $L^2(\mathbb{R}, d\gamma)$. En particular, la función multiplicadora satisface $\xi\left(\frac{1}{2} + i\gamma\right) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$, de modo que el espectro del operador de multiplicación $\Xi$ es puramente real.

#### Demostración
Consideremos la ecuación funcional de la función $\xi$ completada de Riemann:
$$\xi(s) = \xi(1-s), \quad \forall s \in \mathbb{C}.$$
Evaluando dicha identidad sobre la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por otro lado, como $\xi(s)$ es una función entera que toma valores reales sobre el eje real $\mathbb{R}$, el principio de reflexión de Schwarz establece que:
$$\overline{\xi(s)} = \xi(\bar{s}), \quad \forall s \in \mathbb{C}.$$
Sustituyendo $s = \frac{1}{2} + i\gamma$, se deduce la relación de conjugación compleja:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Combinando ambas relaciones funcionales para todo $\gamma \in \mathbb{R}$:
$$\xi\left(\frac{1}{2} + i\gamma\right) = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} \in \mathbb{R}.$$
Dado que el multiplicador $\phi(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right)$ es una función medible de Borel a valores estrictamente reales sobre $\mathbb{R}$, el operador de multiplicación espectral asociado $\Xi = M_\phi$ en $L^2(\mathbb{R}, d\gamma)$ satisface, para cualesquiera $\psi_1, \psi_2 \in \mathcal{D}(\Xi)$:
$$\langle \Xi \psi_1, \psi_2 \rangle = \int_{-\infty}^{\infty} \xi\left(\frac{1}{2} + i\gamma\right) \psi_1(\gamma) \overline{\psi_2(\gamma)} \, d\gamma = \int_{-\infty}^{\infty} \psi_1(\gamma) \overline{\xi\left(\frac{1}{2} + i\gamma\right) \psi_2(\gamma)} \, d\gamma = \langle \psi_1, \Xi \psi_2 \rangle.$$
Por lo tanto, el operador $\Xi$ es esencialmente autoadjunto en su dominio denso y coincide con su adjunto $\Xi^* = \Xi$, demostrando la realidad del espectro del multiplicador. ◼